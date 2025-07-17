import { useEffect, useRef, useState } from "react";
import { useMqtt } from "../contexts/mqtt";

export function useSDStream({
  deviceKey,
  cloudKey,
  encrypted = false,
  profile = null,
  changeStatus = () => { },
}) {
  const { client, connected, publish, subscribe } = useMqtt();
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("pending");

  const timerRef = useRef(null);

  const topic = `kerberos/agent/${cloudKey}`;

  const updateStatus = (newStatus) => {
    setStatus(newStatus);
    changeStatus?.(newStatus);
  };

  useEffect(() => {
    if (!client || !connected) return;

    updateStatus("pending");

    const sendRequest = () => {
      const payload = {
        action: "request-sd-stream",
        device_id: deviceKey,
        value: {
          timestamp: Math.floor(Date.now() / 1000),
        },
      };
      publish(topic, payload, { qos: 2, retain: false });
    };

    // Start polling every 2 seconds
    timerRef.current = setInterval(sendRequest, 1000);

    client.subscribe(`kerberos/hub/` + cloudKey);

    const handleMessage = (topic, payload) => {
      try {
        const msg = JSON.parse(payload.toString());
        if (msg.payload?.action === "receive-sd-stream" && msg.payload.device_id == deviceKey && msg.payload.value?.image) {
          setImage(msg.payload.value?.image.toString());
          updateStatus("started");
        }
      } catch (err) {
        console.warn("Invalid MQTT message received:", err);
      }
    };

    client.on("message", handleMessage);

    return () => {
      clearInterval(timerRef.current);
      client.off("message", handleMessage);
      updateStatus("stopped");
    };
  }, [client, connected]);

  return { image, status };
}
