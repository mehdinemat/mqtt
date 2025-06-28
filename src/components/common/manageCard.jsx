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

const ManageCard = ({ data }) => {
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
          <Text>تنظیمات عمومی</Text>
        </HStack>
      </CardHeader>
      <CardBody>
        <Grid templateColumns="repeat(2, 1fr)" gap={6}>
          <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
            <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
              آیدی دیوار
            </Text>
            <Input value={data?.key} disabled={true} />
          </VStack>
          <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
            <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
              نام دوربین
            </Text>
            <Input value={data?.analytics?.[0]?.cameraname} disabled={true}/>
          </VStack>
        </Grid>
      </CardBody>
    </Box>
  );
};

export default ManageCard;
