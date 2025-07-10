import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider } from '@chakra-ui/react'
import { MqttProvider } from './contexts/mqtt.jsx'
import App from './App.jsx'
import theme from './theme'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MqttProvider config={{
      protocol: 'wss',
      hostname: "mqtt.k.ibagher.ir",
      // port: "443",
      // username: ,
      // password: kerberosConfig.mqttPassword,
      clientId: "AKIAxxxxxxG5Q" + "asdfasdf",
      path: '/mqtt'
    }}>
      <ChakraProvider theme={theme}>
        <App />
      </ChakraProvider>
    </MqttProvider>
  </StrictMode>,
)
