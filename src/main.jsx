import { ChakraProvider } from "@chakra-ui/react";
import { createRoot } from "react-dom/client";
import App from "./App2.jsx";
import { MqttProvider } from "./contexts/mqtt.jsx";
import theme from "./theme";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <MqttProvider
    cloudKey="AKIAxxxxxxG5Q"
    brokerUrl="wss://mqtt.k.ibagher.ir/mqtt"
    config={{
      username: "",
      password: "",
      clean: true,
      clientId: "AKIAxxxxxxG5Q" + "AHBDE",
    }}
  >
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </MqttProvider>
);
