import { Badge, Box, Card, CardBody, CardHeader, Divider, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import { HiOutlineBellAlert } from 'react-icons/hi2';
import { IoCamera } from 'react-icons/io5';
import { MdOutlineKeyboardArrowLeft } from 'react-icons/md';
import { BsCameraVideo } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";

const CameraInfo = ({ data }) => {
  return (
    <Card height={'100%'} variant={'outline'} borderRadius={'15px'} >
      <CardHeader as={HStack} w={'100%'} justifyContent={'space-between'} padding={'16px'} pb={0} pt={'5px'} >
        <HStack alignItems={'center'} justifyContent={'center'}>
          <BsCameraVideo fontSize={'20px'} />
          <Text textStyle={'titleText'} fontSize={'12px'} lineHeight={'38px'}>مشخصات دوربین</Text>
        </HStack>
        <MdOutlineKeyboardArrowLeft fontSize={'20px'} />
      </CardHeader>
      <Divider my={'8px'}/>
      <CardBody as={VStack} pt={0}>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'9px'} color={'gray.600'}>نام دوربین</Text>
          <HStack>
            <BsCameraVideo />
            <Text fontWeight={'400'} fontSize={'11px'}>{data?.name}</Text>
            <Badge colorScheme='green' borderRadius={'15px'}>
              <HStack>
                <Box
                  boxSize="40px"
                  bg="green.400"
                  borderRadius="full"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  color="white"
                  height={'8px'}
                  width={'8px'}
                />
                <Text color={'#1FC16B'}>فعال</Text>
              </HStack>
            </Badge>
          </HStack>
        </VStack>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'9px'} color={'gray.600'}>نام منطقه</Text>
          <HStack>
            <CiLocationOn />
            <Text fontWeight={'400'} fontSize={'11px'}>{data?.address?.region}</Text>
          </HStack>
        </VStack>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'9px'} color={'gray.600'}>زمان آخرین فعالیت</Text>
          <HStack>
            <BsCameraVideo />
            <Text fontWeight={'400'} fontSize={'11px'}>{data?.created_time}</Text>
          </HStack>
        </VStack>
        <VStack w={'100%'} alignItems={'start'} >
          <Text fontWeight={'400'} fontSize={'9px'} color={'gray.600'}>زمان آخرین هشدار</Text>
          <HStack>
            <BsCameraVideo />
            <Text fontWeight={'400'} fontSize={'11px'}>{data?.updated_time}</Text>
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  )
}

export default CameraInfo
