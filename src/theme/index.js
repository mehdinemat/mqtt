import { extendTheme } from '@chakra-ui/react';
import textStyles from './foundations/textStyles';

const theme = extendTheme({
  fonts: {
    heading: `'Estedad', sans-serif`,
    body: `'Estedad', sans-serif`,
  },
  components: {
    Button: {
      baseStyle: {
        outline: "none",
        _focus: {
          outline: "none",
          boxShadow: "none",
        },
        _hover: {
          border: "none",
        },
      },
      defaultProps: {
        size: "md",
        variant: "solid",
        colorScheme: "blue",
        color: "white",
      },
    },
    IconButton: {
      baseStyle: {
        outline: "none",
        _focus: {
          outline: "none",
          boxShadow: "none",
        },
      },
      variants: {
        solid: {
          _hover: {
            border: "none",       // ✅ this will now work
            borderColor: "none",  // optional
            boxShadow: "none",    // optional
          },
        },
      },
      defaultProps: {
        variant: "solid",         // ensure this is used
      },
    },
    Input: {
      defaultProps: {
        colorScheme: "gray", // ✅ add this
      },
    },
    Select: {
      defaultProps: {
        colorScheme: "gray", // ✅ add this
      },
    },
  },
  colors: {
    brand: {
      100: "#f7fafc",
      900: "#1a202c",
    },
  },
  textStyles,
});

export default theme;
