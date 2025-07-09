import { Box, Text, VStack, HStack, Icon } from '@chakra-ui/react'
import React from 'react'
import { MdHome, MdInfo, MdSettings } from 'react-icons/md'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

const MenuList = ({ item }) => {

    const [searchParams] = useSearchParams();
  const type = searchParams.get('type');


  const navigate = useNavigate()
  const location = useLocation()

  const handleClickLink = (link) => {
    navigate(link)
  }

  return (
    <Box >
      <Text fontSize="sm" fontWeight="bold" color="#A3A3A3" pr={'25px'} my={'5px'}>
        {item?.title}
      </Text>

      <VStack spacing={'4px'} align="stretch" position={'relative'}>
        {item?.list.map(({ label, icon, link , query }) => (
          <HStack
            onClick={e => handleClickLink(link)}
            bgColor={(location.pathname == link || (query && type == query)) ? 'gray.100':'white'}
            as="button"
            border={'none'}
            px={3}
            py={2}
            pr={'20px'}
            borderRadius="md"
            spacing={3}
            _hover={{ bg: 'gray.100' }}
            _focus={{outline:'none'}}
            align="center"
            height={'36px'}
            width={'232px'}
          >
            {location.pathname == link && <Box w={'4px'} height={'20px'} bgColor={'blue.500'} position={'absolute'} right={'-14px'} borderTopLeftRadius={'4px'} borderBottomLeftRadius={'4px'} />}
            <Icon as={icon} color="gray.600" boxSize={5} />
            <Text fontSize="sm" color="gray.800">{label}</Text>
          </HStack>
        ))}
      </VStack>
    </Box>
  )
}

export default MenuList
