import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useMqtt } from "../contexts/mqtt";
import { getConfig } from "../config";

const useHDStream = ({
  enabled = false,
  deviceKey,
  cloudKey,
  changeStatus = () => { },
  encrypted = false,
  profile = null,
}) => {
  const { client, connected, publish } = useMqtt();
  const videoRef = useRef(null);
  const pcRef = useRef(null);
  const candidatesQueueRef = useRef([]);
  const cuuidRef = useRef(uuidv4());
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    cuuidRef.current = uuidv4();
  }, [deviceKey]);

  useEffect(() => {
    if (!enabled || !connected || !client) {
      if (pcRef.current) {
        try { pcRef.current.close(); } catch (e) { }
        pcRef.current = null;
      }
      setStatus("stopped");
      try {
        changeStatus(deviceKey, "stopped");
      } catch (e) {
        try { changeStatus("stopped"); } catch (_) { }
      }
      return;
    }

    try {
      try { changeStatus(deviceKey, "pending"); } catch (e) { try { changeStatus("pending"); } catch (_) { } }
    } catch (_) { }

    const turnServer = `turn:${getConfig()?.TURN_URL}`;
    const stunServer = `stun:${getConfig()?.stun}`;

    const config = {
      iceServers: [
        { urls: [stunServer] },
        {
          urls: [turnServer],
          username: "bagher",
          credential: "supersecret",
        },
      ],
    };

    const pc = new RTCPeerConnection(config);
    pcRef.current = pc;
    candidatesQueueRef.current = [];

    pc.onicecandidateerror = console.log;

    pc.oniceconnectionstatechange = () => {
    };

    pc.onconnectionstatechange = () => {
      const newState = pc.connectionState;
      setStatus(newState);
      try { changeStatus(deviceKey, newState); } catch (e) { try { changeStatus(newState); } catch (_) { } }
      if (newState === "failed") {
        try { pc.restartIce(); } catch (e) { /* ignore */ }
      }
    };

    pc.onsignalingstatechange = () => {
      if (pc.signalingState === "stable") {
        for (const candidate of candidatesQueueRef.current) {
          pc.addIceCandidate(candidate).catch(console.warn);
        }
        candidatesQueueRef.current = [];
      }
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const payload = {
          action: "receive-hd-candidates",
          device_id: deviceKey,
          value: {
            timestamp: Math.floor(Date.now() / 1000),
            session_id: cuuidRef.current,
            candidate: JSON.stringify(event.candidate),
          },
        };
        publish(`kerberos/agent/${cloudKey}`, payload);
      }
    };

    pc.ontrack = (event) => {
      if (videoRef.current) {
        videoRef.current.srcObject = event.streams[0];
      }
    };

    const hubTopic = `kerberos/hub/${cloudKey}`;
    client.subscribe(hubTopic);

    const handleMessage = (topic, buffer) => {
      try {
        const full = JSON.parse(buffer.toString());
        const payload = full.payload ?? full;

        if (!payload?.value?.session_id || payload.value.session_id !== cuuidRef.current) return;

        if (payload.action === "receive-hd-answer" && payload.device_id === deviceKey) {
          let remoteSdp = payload.value.sdp;
          let decoded = remoteSdp;
          try {
            decoded = atob(atob(remoteSdp));
          } catch (e1) {
            try {
              decoded = atob(remoteSdp);
            } catch (e2) {
              decoded = remoteSdp;
            }
          }
          pc.setRemoteDescription({ type: "answer", sdp: decoded })
            .then(() => console.log("✅ Remote SDP set"))
            .catch((err) => console.error("❌ Failed to set remote SDP:", err));
        }

        if (payload.action === "receive-hd-candidates" && payload.device_id === deviceKey) {
          try {
            const candidateRaw = payload.value.candidate;
            const parsed = typeof candidateRaw === "string" ? JSON.parse(candidateRaw) : candidateRaw;
            if (pc.currentRemoteDescription) {
              pc.addIceCandidate(parsed).catch(console.warn);
            } else {
              candidatesQueueRef.current.push(parsed);
            }
          } catch (err) {
            console.warn("Invalid candidate payload:", err);
          }
        }
      } catch (err) {
        console.warn("Invalid MQTT message in useHDStream:", err);
      }
    };

    client.on("message", handleMessage);

    const negotiate = async () => {
      try {
        const offer = await pc.createOffer({
          offerToReceiveVideo: true,
          offerToReceiveAudio: true,
        });
        await pc.setLocalDescription(offer);

        const payload = {
          action: "request-hd-stream",
          device_id: deviceKey,
          value: {
            timestamp: Math.floor(Date.now() / 1000),
            session_id: cuuidRef.current,
            session_description: btoa(pc.localDescription.sdp),
          },
        };

        publish(`kerberos/agent/${cloudKey}`, payload);
      } catch (err) {
        console.error("Failed to negotiate HD stream:", err);
      }
    };

    pc.addTransceiver("video", { direction: "sendrecv" });
    pc.addTransceiver("audio", { direction: "sendrecv" });

    negotiate();
    setStatus("connecting");
    try { changeStatus(deviceKey, "connecting"); } catch (e) { try { changeStatus("connecting"); } catch (_) { } }

    return () => {
      try {
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }
      } catch (err) { }
      client.off("message", handleMessage);
      setStatus("stopped");
      try { changeStatus(deviceKey, "stopped"); } catch (e) { try { changeStatus("stopped"); } catch (_) { } }
    };
  }, [client, connected, enabled, deviceKey, cloudKey, publish, changeStatus]);

  return { videoRef, status };
};

export default useHDStream;
