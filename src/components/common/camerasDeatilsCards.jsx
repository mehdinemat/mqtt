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
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>دوربین ۱۱</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>ID</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>UmNAZkELqHYquBNGgZyTaEBqLlBqUv</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>بیشترین فعالیت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>۱ هفته</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>توضیحات</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>این دوربین تا به این تاریخ دچار مشکل فنی نشده است.</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>زمان بوت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>۱ هفته</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>آخرین بارگذاری</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>۱ هفته</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>آخرین فعالیت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>دوربین ۱۱ - ۴۵۸۳۲۶</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام میزبان</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>دوربین ۱۱ -5855487789-zqgx5</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>ساخت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>x86_64</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نسخه فعلی</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>3.3.5</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>انتشار</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>3a984f1</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>MAC</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>x86_64</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>IP</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>127.0.0.1/8</Text>
          </HStack>
        </VStack>
      </CardBody>
    </Box>
  )
}

export default CamerasDetailsCards
