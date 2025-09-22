import { ChakraProvider } from "@chakra-ui/react";
import generate from "random-string";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { MqttProvider } from "./contexts/mqtt.jsx";
import theme from "./theme";
import { loadConfig } from './config.jsx';

import "./index.css";

loadConfig().then(() => {
  createRoot(document.getElementById("root")).render(
    <MqttProvider
      cloudKey="AKIAxxxxxxG5Q"
      brokerUrl="wss://mqtt.k.ibagher.ir/mqtt"
      config={{
        username: "",
        password: "",
        clean: true,
        clientId: "AKIAxxxxxxG5Q" + generate(),
      }}
    >
      <ChakraProvider theme={theme}>
        <App />
      </ChakraProvider>
    </MqttProvider>
  );
});



