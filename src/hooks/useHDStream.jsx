import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useMqtt } from "../contexts/mqtt";

const useHDStream = ({
  deviceKey,
  cloudKey,
  changeStatus,
  encrypted = false,
  profile,
}) => {
  const { client, connected, publish } = useMqtt();
  const videoRef = useRef(null);
  const pcRef = useRef(null);
  const candidatesQueueRef = useRef([]);
  const cuuidRef = useRef(uuidv4());
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (!connected) return;
    console.log("CONNECTED", connected);
    changeStatus(deviceKey, "pending");

    const turnServer = "turn:turn2.ibagher.ir:8443";
    const stunServer = "stun:turn2.ibagher.ir:8443";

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

    pc.onicecandidateerror = console.log;

    pc.oniceconnectionstatechange = () => {
      console.log("ICE State:", pc.iceConnectionState);
    };

    pc.onconnectionstatechange = () => {
      const newState = pc.connectionState;
      console.log("Connection State:", newState);
      setStatus(newState);
      changeStatus(newState);

      if (newState === "failed") {
        pc.restartIce();
      }
    };

    pc.onsignalingstatechange = () => {
      if (pc.signalingState === "stable") {
        for (const candidate of candidatesQueueRef.current) {
          pc.addIceCandidate(candidate);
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
            candidate: event.candidate.candidate,
          },
        };
        publish(`kerberos/agent/${cloudKey}`, payload);
      }
    };

    pc.ontrack = (event) => {
      console.log(event);
      if (videoRef.current) {
        videoRef.current.srcObject = event.streams[0];
      }
    };

    // MQTT setup
    client.subscribe(`kerberos/hub/${cloudKey}`);

    client.on("message", (topic, buffer) => {
      const { payload } = JSON.parse(buffer.toString());

      if (!payload?.value?.session_id || 
        payload.value.session_id !== cuuidRef.current) return;

      if (payload.action === "receive-hd-answer" && payload.device_id == deviceKey) {
        const answer = atob(atob(payload.value.sdp));
        pc.setRemoteDescription(
          new RTCSessionDescription({ type: "answer", sdp: answer })
        )
          .then(() => console.log("✅ Remote SDP set"))
          .catch((err) => console.error("❌ Failed to set remote SDP:", err));
      }

      if (payload.action === "receive-hd-candidates" && payload.device_id == deviceKey) {
        const candidate = JSON.parse(payload.value.candidate);
        if (pc.currentRemoteDescription) {
          pc.addIceCandidate(candidate);
        } else {
          candidatesQueueRef.current.push(candidate);
        }
      }
    });

    const negotiate = async () => {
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
    };

    pc.addTransceiver("video", { direction: "sendrecv" });
    pc.addTransceiver("audio", { direction: "sendrecv" });

    negotiate();
    changeStatus("connecting");

    return () => {
      pc.close();
      // client.unsubscribe(`kerberos/device/${deviceKey}`);
      changeStatus("disconnected");
    };
  }, [connected]);

  return {
    videoRef,
    status,
  };
};

export default useHDStream;
