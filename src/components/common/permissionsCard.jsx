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
  useToast,
  VStack,
} from "@chakra-ui/react";
import axios from "axios";
import React, { useState } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import api, { baseUrl } from "../../lib/api";
import useSWRMutation from "swr/mutation";
import { useParams } from "react-router-dom";

const liveviewOptions = [{
  text: "No permissions",
  value: 1,
  parent: "",
}, {
  text: "Can watch SD",
  value: 2,
  parent: "",
}, {
  text: "Can watch SD and HD",
  value: 3,
  parent: "",
}]

const ptzOptions = [{
  text: "No permissions",
  value: 1,
  parent: "",
}, {
  text: "Can Zoom",
  value: 2,
  parent: "",
}, {
  text: "Can Pan and Tilt",
  value: 3,
  parent: "",
}, {
  text: "Can PTZ",
  value: 4,
  parent: "",
}, {
  text: "Can PTZ and use presets",
  value: 5,
  parent: "",
}]

const remoteConfigOptions = [{
  text: "No permissions",
  value: 1,
  parent: "",
}, {
  text: "Can remotely configure agent",
  value: 2,
  parent: "",
},]


const putRequest = (url, { arg: { id, ...data } }) => {
  return api.put(baseUrl + url + `${id}`, data)
}

const PermissionsCard = () => {

  const toast = useToast()

  const [live, setLive] = useState('')
  const [ptz, setPtz] = useState('')
  const [remote, setRemote] = useState('')

  const { id } = useParams();

  const { trigger: triggerPerm, isLoading, isMutating } = useSWRMutation(`devices/`, putRequest, {
    onSuccess: () => {
      toast({
        status: 'success',
        title: "موفقیت",
        description: 'عملیات با موفقیت انجام شد.',
        isClosable: true,
        duration: '3000'
      })
    }
  })

  const handleUpdatePerm = () => {
    triggerPerm({ id: id, device: { featurePermissions: { liveview: parseInt(live), ptz: parseInt(ptz), remote_config: parseInt(remote) } } })
  }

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
          <Select dir="ltr" onChange={e => setLive(e.target.value)} value={live}>
            {
              liveviewOptions?.map((item) => (
                <option value={item?.value}>{item?.text}</option>
              ))
            }
          </Select>
        </VStack>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            حرکت / شیب / بزرگنمایی
          </Text>
          <Select dir="ltr" onChange={e => setPtz(e.target.value)} value={ptz}>
            {
              ptzOptions?.map((item) => (
                <option value={item?.value}>{item?.text}</option>
              ))
            }
          </Select>
        </VStack>
        <VStack w={"100%"} alignItems={"start"} mb={"13px"}>
          <Text fontWeight={"400"} fontSize={"12px"} color={"gray.600"}>
            مدیریت از راه دور
          </Text>
          <Select dir="ltr" onChange={e => setRemote(e.target.value)} value={remote}>
            {
              remoteConfigOptions?.map((item) => (
                <option value={item?.value}>{item?.text}</option>
              ))
            }
          </Select>
        </VStack>
        <HStack w={"100%"} alignItems={"end"} justifyContent={"end"}>
          <Button colorScheme="blue" mt={'20px'} onClick={e => handleUpdatePerm()} isLoading={isMutating}>اعمال تغییرات</Button>
        </HStack>
      </CardBody>
    </Box>
  );
};

export default PermissionsCard;
