import {
  Box,
  Card,
  CardBody,
  CardHeader,
  Divider,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";

const CameraSpecific = () => {
  return (
    <Box
      as={Card}
      variant={"outline"}
      w={"100%"}
      borderRadius={"15px"}
      border={"1px"}
      borderColor={"gray.200"}
      minHeight={"100px"}
      mt={"32px"}
    >
      <CardHeader>
        <Text>مشخصات دوربین</Text>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            تیپ
          </Text>
          <HStack>
            <Text fontWeight={"400"} fontSize={"14px"}>
              دوربین IP
            </Text>
          </HStack>
        </VStack>
        <Divider my={"5px"} />
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            تاریخ نصب
          </Text>
          <HStack>
            <Text fontWeight={"400"} fontSize={"14px"}>
              ۸ فروردین ۱۴۰۴
            </Text>
          </HStack>
        </VStack>
        <Divider my={"5px"} />
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            آخرین تغییرات
          </Text>
          <HStack>
            <Text fontWeight={"400"} fontSize={"14px"}>
              ۸ اسفند ۱۴۰۳
            </Text>
          </HStack>
        </VStack>
        <Divider my={"5px"} />
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            نام تجاری
          </Text>
          <HStack>
            <Text fontWeight={"400"} fontSize={"14px"}>
              امین
            </Text>
          </HStack>
        </VStack>
        <Divider my={"5px"} />
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            مدل (نسخه)
          </Text>
          <HStack>
            <Text fontWeight={"400"} fontSize={"14px"}>
              ۱.۲.۳
            </Text>
          </HStack>
        </VStack>
      </CardBody>
    </Box>
  );
};

export default CameraSpecific;
