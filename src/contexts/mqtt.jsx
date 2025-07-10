import CryptoJS from "crypto-js";
import mqtt from "mqtt";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { v4 as uuidv4 } from "uuid";

export const MqttContext = createContext(null);

export const useMqtt = () => useContext(MqttContext);

export const MqttProvider = ({ cloudKey, brokerUrl, config, children }) => {
  const clientRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const client = mqtt.connect(brokerUrl, {
      ...config,
      protocolId: "MQTT",
      protocolVersion: 4,
    });
    clientRef.current = client;

    client.on("connect", () => {
      console.log("[MQTT] Connected");
      setConnected(true);
    });

    client.on("error", (err) => {
      console.error("[MQTT] Error:", err);
    });

    client.on("close", () => {
      console.warn("[MQTT] Disconnected");
      setConnected(false);
    });

    return () => client.end();
  }, [config]);

  /**
   * Updated publish function that mirrors the Angular service encryption flow.
   *
   * @param {string} topic - The MQTT topic
   * @param {Object} payload - The payload object to be sent
   * @param {boolean} hidden - Whether to apply the hidden encryption branch
   * @param {Object|null} p - An optional profile object (if provided, updates our profile reference)
   */
  const publish = useCallback((topic, payload, hidden = false) => {
    // If a profile is pr ovided, update our reference.

    // Encryption setup
    let public_key = "";
    let fingerprint = "";

    // Generate hash of payload (used as a fingerprint)
    const payload_hash = CryptoJS.SHA256(JSON.stringify(payload)).toString(
      CryptoJS.enc.Hex
    );

    // Create the message with metadata
    const message = {
      mid: uuidv4(),
      timestamp: Math.floor(Date.now() / 1000),
      hidden: false,
      encrypted: public_key !== "",
      fingerprint,
      device_id: payload.device_id, // Make sure payload includes a device_id property
      payload,
      payload_hash,
    };

    // Only attempt to publish if the client is available and connected.
    if (clientRef.current) {
      // Publishing with QoS 2 and without retaining the message.
      clientRef.current.publish(
        topic,
        JSON.stringify(message),
        { qos: 0, retain: false },
        console.log
      );
    } else {
      console.warn("[MQTT] Client not connected; publish aborted.");
    }
  }, [clientRef.current]);

  const subscribe = useCallback(
    (topic) => {
      clientRef.current.subscribe(topic);
    },
    [clientRef.current]
  );

  if (!clientRef.current) return null;

  return (
    <MqttContext.Provider
      value={{
        client: clientRef.current,
        connected,
        publish,
        subscribe,
      }}
    >
      {children}
    </MqttContext.Provider>
  );
};
