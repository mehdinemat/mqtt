import { useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import mqtt from 'mqtt';

const useWebRTCStream = ({ deviceKey, cloudKey, changeStatus, encrypted = false, profile }) => {
  const videoRef = useRef(null);
  const [status, setStatus] = useState('pending');
  const pcRef = useRef(null);
  const cuuidRef = useRef(null);
  const candidatesQueueRef = useRef([]);
  const mqttClientRef = useRef(null);

  useEffect(() => {
    cuuidRef.current = uuidv4();

    const stunServer = 'stun:stun.l.google.com:19302'; // replace with your TURN
    const turnServer = {
      urls: ['turn:your.turn.server:3478'],
      username: 'yourUsername',
      credential: 'yourPassword'
    };

    const config = {
      iceServers: [
        { urls: stunServer },
        turnServer
      ]
    };

    const pc = new RTCPeerConnection(config);
    pcRef.current = pc;

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const payload = {
          action: 'receive-hd-candidates',
          device_id: deviceKey,
          value: {
            session_id: cuuidRef.current,
            candidate: JSON.stringify(event.candidate)
          }
        };
        mqttClientRef.current.publish(`kerberos/agent/${cloudKey}`, JSON.stringify(payload));
      }
    };

    pc.onconnectionstatechange = () => {
      setStatus(pc.connectionState);
      if (pc.connectionState === 'failed') {
        pc.restartIce();
      }
    };

    pc.onsignalingstatechange = () => {
      if (pc.signalingState === 'stable') {
        candidatesQueueRef.current.forEach(candidate => pc.addIceCandidate(candidate));
        candidatesQueueRef.current = [];
      }
    };

    pc.ontrack = (event) => {
      if (videoRef.current) {
        videoRef.current.srcObject = event.streams[0];
      }
    };

    mqttClientRef.current = mqtt.connect('wss://your.mqtt.broker:port');

    mqttClientRef.current.on('connect', () => {
      mqttClientRef.current.subscribe(`kerberos/device/${deviceKey}`);
    });

    mqttClientRef.current.on('message', (topic, message) => {
      const event = JSON.parse(message.toString());
      if (event.action === 'receive-hd-answer') {
        if (event.value.session_id !== cuuidRef.current) return;
        const answer = JSON.parse(atob(atob(event.value.sdp)));
        pc.setRemoteDescription(new RTCSessionDescription(answer));
      } else if (event.action === 'receive-hd-candidates') {
        if (event.value.session_id !== cuuidRef.current) return;
        const candidate = JSON.parse(event.value.candidate);
        if (pc.currentRemoteDescription) {
          pc.addIceCandidate(candidate);
        } else {
          candidatesQueueRef.current.push(candidate);
        }
      }
    });

    const startNegotiation = async () => {
      const offer = await pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: true });
      await pc.setLocalDescription(offer);
      const payload = {
        action: 'request-hd-stream',
        device_id: deviceKey,
        value: {
          session_id: cuuidRef.current,
          session_description: btoa(btoa(JSON.stringify(offer)))
        }
      };
      mqttClientRef.current.publish(`kerberos/agent/${cloudKey}`, JSON.stringify(payload));
    };

    pc.addTransceiver('video', { direction: 'sendrecv' });
    pc.addTransceiver('audio', { direction: 'sendrecv' });
    startNegotiation();

    changeStatus('connecting');

    return () => {
      if (pc) pc.close();
      if (mqttClientRef.current) mqttClientRef.current.end();
      changeStatus('disconnected');
    };
  }, [deviceKey, cloudKey, changeStatus]);

  return {
    videoRef,
    status
  };
};

export default useWebRTCStream;
