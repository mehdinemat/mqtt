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

const CameraSpecific = ({ data }) => {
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
              {data?.analytics?.[0]?.cameratype}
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
              {data?.installationDate}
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
              {data?.lastMaintenance}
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
              {data?.brand}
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
              {data?.model}
            </Text>
          </HStack>
        </VStack>
      </CardBody>
    </Box>
  );
};

export default CameraSpecific;
