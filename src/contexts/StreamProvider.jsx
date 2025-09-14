import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useMqtt } from "../contexts/mqtt";

const StreamContext = createContext(null);

export const StreamProvider = ({ cloudKey, devices = [], pollInterval = 2000, children }) => {
  const { client, connected, publish } = useMqtt();
  const imagesRef = useRef({});
  const subscribersRef = useRef({});

  const getImage = useCallback((deviceKey) => {
    return imagesRef.current[deviceKey] || null;
  }, []);

  const subscribe = useCallback((deviceKey, cb) => {
    if (!subscribersRef.current[deviceKey]) {
      subscribersRef.current[deviceKey] = new Set();
    }
    subscribersRef.current[deviceKey].add(cb);

    try {
      cb(imagesRef.current[deviceKey] || null);
    } catch (e) { /* ignore */ }

    return () => {
      const set = subscribersRef.current[deviceKey];
      if (set) {
        set.delete(cb);
        if (set.size === 0) {
          delete subscribersRef.current[deviceKey];
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!client || !connected) return;

    const hubTopic = `kerberos/hub/${cloudKey}`;
    client.subscribe(hubTopic);

    const handleMessage = (topic, payloadBuffer) => {
      try {
        const msg = JSON.parse(payloadBuffer.toString());
        const payload = msg.payload ?? msg;

        if (
          payload?.action === "receive-sd-stream" &&
          payload?.device_id &&
          payload?.value?.image
        ) {
          const deviceId = payload.device_id;
          const image = payload.value.image.toString();

          imagesRef.current[deviceId] = image;

          const subs = subscribersRef.current[deviceId];
          if (subs) {
            for (const cb of subs) {
              try {
                cb(image);
              } catch (err) { /* ignore subscriber errors */ }
            }
          }
        }
      } catch (err) {
        console.warn("StreamProvider: invalid mqtt payload", err);
      }
    };

    client.on("message", handleMessage);

    const agentTopic = `kerberos/agent/${cloudKey}`;
    const sendRequests = () => {
      devices.forEach((deviceKey) => {
        publish(agentTopic, {
          action: "request-sd-stream",
          device_id: deviceKey,
          value: { timestamp: Math.floor(Date.now() / 1000) },
        });
      });
    };

    sendRequests();
    const interval = setInterval(sendRequests, pollInterval);

    return () => {
      clearInterval(interval);
      client.off("message", handleMessage);
    };
  }, [client, connected, devices, cloudKey, publish, pollInterval]);

  const requestImage = useCallback(
    (deviceKey) => {
      if (!publish) return;
      publish(`kerberos/agent/${cloudKey}`, {
        action: "request-sd-stream",
        device_id: deviceKey,
        value: { timestamp: Math.floor(Date.now() / 1000) },
      });
    },
    [publish, cloudKey]
  );

  const value = {
    getImage,
    subscribe,
    requestImage,
  };

  return <StreamContext.Provider value={value}>{children}</StreamContext.Provider>;
};

export const useStreamContext = () => {
  const ctx = useContext(StreamContext);
  if (!ctx) throw new Error("useStreamContext must be used inside StreamProvider");
  return ctx;
};

export const useStreamImage = (deviceKey) => {
  const { getImage, subscribe } = useStreamContext();
  const [image, setImage] = React.useState(() => getImage(deviceKey));

  React.useEffect(() => {
    if (!deviceKey) return;
    const unsub = subscribe(deviceKey, setImage);
    return unsub;
  }, [deviceKey, subscribe]);

  return image;
};
