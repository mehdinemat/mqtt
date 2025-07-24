import { Badge, Box, Card, CardBody, CardHeader, Divider, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'




const CamerasDetailsCards = ({ data }) => {
  return (
    <Box as={Card} variant={'outline'} w={'100%'} borderRadius={'15px'} border={'1px'} borderColor={'gray.200'} minHeight={'100px'} mt={'32px'}>
      <CardHeader>
        <Text>جزئیات دوربین</Text>
      </CardHeader>
      <CardBody>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نام</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.cameraname}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>ID</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.key}</Text>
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
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.description}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>زمان بوت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.uptime}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>آخرین بارگذاری</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.boot_time}</Text>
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
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.hostname}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>ساخت</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.architecture}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>نسخه فعلی</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.version}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>انتشار</Text>
          <HStack>
            <Text fontWeight={'400'} fontSize={'14px'}>{data?.analytics?.[0]?.release}</Text>
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>MAC</Text>
          <HStack>
            {
              data?.analytics?.[0]?.mac_list?.map((ip, index) => (
                <Badge key={index} fontWeight={'400'} fontSize={'14px'}>{ip}</Badge>
              ))
            }
          </HStack>
        </VStack>
        <Divider my={'5px'} />
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'12px'} color={'gray.600'}>IP</Text>
          <HStack>
            {
              data?.analytics?.[0]?.ip_list?.map((ip, index) => (
                <Badge key={index} fontWeight={'400'} fontSize={'14px'}>{ip}</Badge>
              ))
            }
          </HStack>
        </VStack>
      </CardBody>
    </Box>
  )
}

export default CamerasDetailsCards
