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

const DefineRegoin = () => {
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
          <FaDrawPolygon />
          <Text>منطقه تعریف شده</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"}>
          <Text fontSize={"12px"} color={"gray.600"}>
            با تعریف یک یا چند منطقه، حرکت فقط در مناطقی که شما تعریف کرده اید
            ردیابی می شود
          </Text>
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

export default DefineRegoin;
