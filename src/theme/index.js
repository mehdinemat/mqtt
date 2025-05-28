import { extendTheme } from '@chakra-ui/react'
import Avatar from './components/Avatar'
import Button from './components/Button'
import textStyles from './foundations/textStyles'
const theme = extendTheme({
  fonts: {
    heading: `'Estedad', sans-serif`,
    body: `'Estedad', sans-serif`,
  },
  components: {
    Button,
    Avatar,
  },
  colors: {
    brand: {
      100: "#f7fafc",
      900: "#1a202c",
    },
  },
  textStyles,
})

export default theme
