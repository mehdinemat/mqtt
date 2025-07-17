import { Box, Button, Center, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'

const NoStream = ({height='100%' , mt='0px'}) => {
  return (
    <Box as={Center} padding={'10px'} py={'30px'} height={height} bgColor={'gray.50'} borderBottomLeftRadius={'15px'}
      borderBottomRightRadius={'15px'} mt={mt} w={'100%'}>
      <VStack justifyContent={'center'} height={'100%'} gap={'40px'}>
        <VStack>
          <Text fontSize={'15px'} color={'gray.900'} fontWeight={'700'}>تصویری موجود نیست</Text>
          <Text textAlign={'center'} fontSize={'10px'} color={'gray.600'} fontWeight={'500'}>این دوربین تاکنون هیچ ویدیو یا تصویری آپلود نکرده است. مطمئن شوید که به درستی پیکربندی شده است.</Text>
        </VStack>
        <Button>مدیریت دوربین</Button>
      </VStack>
    </Box>
  )
}

export default NoStream
