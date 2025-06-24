import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  HStack,
  Input,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { IoSettingsOutline } from "react-icons/io5";
import { GoDeviceCameraVideo } from "react-icons/go";
import { FaDrawPolygon } from "react-icons/fa";
import { CiCircleInfo } from "react-icons/ci";

const PristList = () => {
  return (
    <Box
      as={Card}
      variant={"outline"}
      w={"100%"}
      borderRadius={"15px"}
      border={"1px"}
      borderColor={"gray.200"}
      minHeight={"100px"}
      mb={6}
    >
      <CardHeader>
        <HStack>
          <CiCircleInfo />
          <Text>لیست پریست های سفارشی</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontSize={"12px"} color={"gray.600"}>
            هیچ از پریستی اضافه نشده است
          </Text>
        </VStack>
      </CardBody>
    </Box>
  );
};

export default PristList;
