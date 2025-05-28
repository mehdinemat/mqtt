import { Box, Text, VStack, HStack, Icon } from '@chakra-ui/react'
import React from 'react'
import { MdHome, MdInfo, MdSettings } from 'react-icons/md'

const MenuList = ({ item }) => {
  return (
    <Box>
      <Text fontSize="sm" fontWeight="bold" color="#A3A3A3" pr={'25px'} my={'5px'}>
        {item?.title}
      </Text>

      <VStack spacing={'4px'} align="stretch">
        {item?.list.map(({ label, icon }) => (
          <HStack
            as="button"
            border={'none'}
            px={3}
            py={2}
            pr={'20px'}
            borderRadius="md"
            spacing={3}
            _hover={{ bg: 'gray.100' }}
            align="center"
            height={'36px'}
            width={'232px'}
          >
            <Icon as={icon} color="gray.600" boxSize={5} />
            <Text fontSize="sm" color="gray.800">{label}</Text>
          </HStack>
        ))}
      </VStack>
    </Box>
  )
}

export default MenuList
