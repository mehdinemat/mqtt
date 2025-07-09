import { Box, Button, Card, CardBody, CardHeader, Divider, HStack, IconButton, Select, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import { IoSettingsOutline } from 'react-icons/io5'
import { IoInformationCircleOutline } from "react-icons/io5";
import { GoPencil } from "react-icons/go";
import { LuFile } from "react-icons/lu";


const GroupInfo = () => {
  return (
    <Box
      as={Card}
      variant={"outline"}
      w={"100%"}
      borderRadius={"15px"}
      border={"1px"}
      borderColor={"gray.200"}
      minHeight={"100px"}
      boxShadow="0px 1px 2px 0px #0A0D1414"

    >
      <CardHeader as={HStack} w={'100%'} justifyContent={'space-between'}>
        <HStack>
          <IoInformationCircleOutline />
          <Text>اطلاعات گروه</Text>
        </HStack>
        <IconButton icon={<GoPencil />} colorScheme='gray' />
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            نام
          </Text>
          <Text fontWeight={"400"} fontSize={"14px"} color={"gray.900"}>
            گروه ۱
          </Text>
        </VStack>
        <Divider my={'16px'} />
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            نوع
          </Text>
          <Text fontWeight={"400"} fontSize={"14px"} color={"gray.900"}>
            دوربین
          </Text>
        </VStack>
        <Divider my={'16px'} />
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            توضیحات
          </Text>
          <Text fontWeight={"400"} fontSize={"14px"} color={"gray.900"}>
            گروه ۱
          </Text>
        </VStack>
        <Divider my={'16px'} />
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            ID گروه
          </Text>
          <Text fontWeight={"400"} fontSize={"14px"} color={"gray.900"}>
            ddllwodmfjf
          </Text>
        </VStack>
        <Divider my={'16px'} />
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            رنگ نشان
          </Text>
          <Box w={'12px'} h={'12px'} bgColor={'red.300'} borderRadius={'50px'} />
        </VStack>
      </CardBody>
    </Box>
  )
}

export default GroupInfo
