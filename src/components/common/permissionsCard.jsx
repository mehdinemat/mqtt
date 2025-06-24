import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  HStack,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { IoSettingsOutline } from "react-icons/io5";

const PermissionsCard = () => {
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
        <HStack>
          <IoSettingsOutline />
          <Text>مجوزهای دوربین</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            آیدی دیوار
          </Text>
          <Select>
            <option></option>
            <option></option>
            <option></option>
          </Select>
        </VStack>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            حرکت / شیب / بزرگنمایی
          </Text>
          <Select>
            <option></option>
            <option></option>
            <option></option>
          </Select>
        </VStack>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            مدیریت از راه دور
          </Text>
          <Select>
            <option></option>
            <option></option>
            <option></option>
          </Select>
        </VStack>
        <HStack w={"100%"} alignItems={"end"} justifyContent={"end"}>
          <Button colorScheme="blue" mt={'20px'}>اعمال تغییرات</Button>
        </HStack>
      </CardBody>
    </Box>
  );
};

export default PermissionsCard;
