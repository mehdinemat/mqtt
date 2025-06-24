import { Box, Card, CardBody, CardHeader, Divider, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'

const CamerasDetailsCards = () => {
  return (
    <Box as={Card} variant={'outline'} w={'100%'} borderRadius={'15px'} border={'1px'} borderColor={'gray.200'} minHeight={'100px'} mt={'32px'}>
      <CardHeader>
        <Text>جزئیات دوربین</Text>
      </CardHeader>
      <CardBody>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>'ffdfd</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>'ffdfd</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>'ffdfd</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>'ffdfd</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>'ffdfd</Text>
          </HStack>
        </VStack>
      </CardBody>
    </Box>
  )
}

export default CamerasDetailsCards
