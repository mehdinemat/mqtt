import { selectAnatomy } from '@chakra-ui/anatomy';
import { createMultiStyleConfigHelpers } from '@chakra-ui/react';

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(selectAnatomy.keys);

const baseStyle = definePartsStyle({
  field: {
    _focusVisible: {
      border: 'none',
      boxShadow: 'none',
    },
    _focus: {
      border: 'none',
      boxShadow: 'none',
    },
  },
});

export const selectTheme = defineMultiStyleConfig({ baseStyle });
