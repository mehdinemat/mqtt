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

const SettingsCamera = () => {
  return (
    <Box
      as={Card}
      variant={"outline"}
      w={"100%"}
      borderRadius={"15px"}
      border={"1px"}
      borderColor={"gray.200"}
      minHeight={"100px"}
    >
      <CardHeader>
        <HStack>
          <IoSettingsOutline />
          <Text>تنظیمات ONVIF</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontSize={"12px"} color={"gray.600"}>
            اعتبار برای برقراری ارتباط با قابلیت های ONVIF. این ها برای PTZ یا
            سایر قابلیت های ارائه شده توسط دوربین استفاده می شوند.
          </Text>
          <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
            <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
              XADDR
            </Text>
            <Input />
          </VStack>
          <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
            <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
              نام کاربری
            </Text>
            <Input />
          </VStack>
          <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
            <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
              رمز عبور
            </Text>
            <Input />
          </VStack>
        </VStack>
        <HStack w={"100%"} alignItems={"end"} justifyContent={"end"}>
          <Button colorScheme="blue" mt={"20px"}>
            اعمال تغییرات
          </Button>
        </HStack>
      </CardBody>
    </Box>
  );
};

export default SettingsCamera;
