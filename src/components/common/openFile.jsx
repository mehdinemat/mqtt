import { Box, Card, CardBody, CardHeader, HStack, Text, VStack } from '@chakra-ui/react';
import React from 'react'
import { LuFile } from "react-icons/lu";

const OpenFile = () => {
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
          <LuFile />
          <Text>پرونده های باز</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"} bg={'gray.50'} height={'45px'} padding={'16px'}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            هیچ پرونده باز پیدا نشد
          </Text>
        </VStack>
      </CardBody>
    </Box>
  )
}

export default OpenFile
