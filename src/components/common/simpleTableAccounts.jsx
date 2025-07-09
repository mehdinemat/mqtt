import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip, Spinner, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, Tabs, TabList, Tab, TabPanels, TabPanel, Grid, GridItem, VStack, Text, Input, FormControl, Switch, FormLabel, Button, Badge, ModalFooter, useToast, IconButton } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosArrowBack, IoIosCheckmarkCircle } from "react-icons/io";
import { IoAdd, IoEyeOutline } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import { baseUrl } from "../../lib/api";
import { Controller, useForm } from "react-hook-form";
import MultiSelectComboBox from "./MultiSelectCombobox";
import useSWR from "swr";
import { useNavigate } from "react-router-dom";


const deleteRequest = (url, { arg: { id, ...data } }) => {
  return axios.delete(baseUrl + url + id, {
    headers: { Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTIxNDcyNjQsIm9yaWdfaWF0IjoxNzUyMDYwODY0LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.bBvm-m4EzmeVRuuKcaAj__CQFNXOww5ivWEDbtR2M34` }
  })
}

const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTIxNDcyNjQsIm9yaWdfaWF0IjoxNzUyMDYwODY0LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.bBvm-m4EzmeVRuuKcaAj__CQFNXOww5ivWEDbtR2M34` }
  })
}

const options = [
  { label: 'منطقه ونک', value: 22 },
  { label: 'منطقه تهرانپارس', value: 33 },
  { label: 'منطقه آزادی', value: 44 },
];

export default function SimpleTableAccount({ header, tableList, data, mutate }) {
  const toast = useToast()
  const navigate = useNavigate()

  const { isOpen, onOpen, onClose } = useDisclosure()

  const { register: registerWall, setValue: setValueWall, getValues: getValuesWall, control, handleSubmit } = useForm({
    defaultValues: {
      isActive: 0,
      header: 0,
      domain: "",
      groups: [],
      io: 0,
      liveview: 0,
      ptz: 0,
      sites: []
    }
  })

  const { trigger: triggerDeleteWall, isMutating: isMutatingDelete } = useSWRMutation(`videowalls/`, deleteRequest, {
    onSuccess: () => {
      mutate()
    }
  })
  const { trigger: triggerDevice, isMutating: isMutatingDevice } = useSWRMutation(`videowalls`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت.',
        description: "درایو با موفقیت اضافه شد.",
        status: 'success',
        duration: 6000,
        isClosable: true,
      })
      onClose()
    }
  })

  const { data: dataDevice, isLoading: isLsoadingDevice } = useSWR(`devices`)

  const handleDeleteWall = (id) => {
    triggerDeleteWall({ id: id })
  }

  const handleEditWall = (item) => {
    setValueWall('name', item?.name)
    setValueWall('description', item?.description)
    setValueWall('pass_code', item?.pass_code)
    onOpen()
  }

  const onSubmitWall = (e) => {
    console.log('test')
    triggerDevice(e)
  }
  const handleGroupDetails = () => {
    navigate('/groups/143')
  }

  return (
    <TableContainer w={'100%'}>
      <HStack w={'100%'} justifyContent={'end'}>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} onClick={onOpen}>اضافه کردن حساب</Button>
      </HStack>
      <Table variant="simple" mt={'24px'}>
        <Thead bg="gray.50"> {/* Gray header */}
          <Tr>
            {header?.map((item) => (
              <Th>{item?.label}</Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {
            data?.map((item) => (
              <Tr>
                <Td>{item?.firstname} {item?.lastname}</Td>
                <Td>{item?.username}</Td>
                <Td>{item?.role}</Td>
                <Td>{item?.groups || 0}</Td>
                <Td>{item?.sites || 0}</Td>
                <Td>{item?.devices || 0}</Td>
                <Td>{item?.isActive ? <IoIosCheckmarkCircle color='green' fontSize={'20px'} /> : <IoIosCheckmarkCircle color='red' fontSize={'20px'} />}</Td>
                <Td><HStack>
                  <Tooltip label='حذف'>
                    {isMutatingDelete ? <Spinner /> : <PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} onClick={e => handleDeleteWall(item?.id)} />}
                  </Tooltip>
                  <Tooltip label="ویرایش">
                    <FiEdit2 fontSize={'15px'} cursor={'pointer'} onClick={e => handleEditWall(item)} />
                  </Tooltip>
                  <Tooltip label='نمایش'>
                    <IconButton icon={<IoIosArrowBack />} colorScheme='gray' variant={'ghost'} onClick={e => handleGroupDetails()} />
                  </Tooltip>
                </HStack></Td>
              </Tr>

            ))
          }
        </Tbody>
      </Table>

    </TableContainer>
  );
}
