import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip, Spinner, useDisclosure, IconButton, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter, Button, Text } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import api, { baseUrl } from "../../lib/api";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const deleteRequest = (url, { arg: { id, ...data } }) => {
  return api.delete(baseUrl + url + id)
}

export default function SimpleTable({ header, tableList, data, mutate }) {

  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [selectedItem, setSelectedItem] = useState('')

  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isOpenDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useDisclosure()

  const { register: registerWall, setValue: setValueWall, getValues: getValuesWall, control, handleSubmit, reset } = useForm({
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
      onCloseDelete()
    }
  })

  const handleDeleteWall = (item) => {
    setSelectedItem(item)
    onOpenDelete()
    // triggerDeleteWall({ id: id })
  }

  const handleEditWall = (item) => {
    onOpen()
    setValueWall('name', item?.name)
    setValueWall('description', item?.description)
    setValueWall('pass_code', item?.pass_code)
  }

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (!isOpen) {
      reset()
    }
  }, [isOpen])

  const handleClickViewVideo = (key) => {
    window.open(`/wall/${key}`, '_blank')
  }

  const handleDeleteItem = () => {
    triggerDeleteWall({ id: selectedItem?.id })
  }


  return (
    <TableContainer>
      <SearchWallBar handleSubmit={handleSubmit} control={control} registerWall={registerWall} isOpen={isOpen} onClose={onClose} onOpen={onOpen} setSearch={setSearch} />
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
            filteredData?.map((item) => (
              <Tr>
                <Td>{item?.name}</Td>
                <Td>{item?.sites?.[0]}</Td>
                <Td>{item?.cameras?.[0]}</Td>
                <Td>{item?.groups?.[0]}</Td>
                <Td><IoIosCheckmarkCircle color='green' fontSize={'20px'} /></Td>
                <Td><HStack gap={0}>
                  <Tooltip label='نمایش'>
                    <IconButton icon={<IoEyeOutline fontSize={'15px'} cursor={'pointer'} />} variant={'ghost'} colorScheme="gray" onClick={e => handleClickViewVideo(item?.short_link)} />
                  </Tooltip>
                  <Tooltip label='حذف'>
                    {isMutatingDelete
                      ? <Spinner />
                      : <IconButton icon={<PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} onClick={e => handleDeleteWall(item)} />} variant={'ghost'} colorScheme="gray" />
                    }
                  </Tooltip>
                  <Tooltip label="ویرایش" >
                    <IconButton icon={<FiEdit2 fontSize={'15px'} cursor={'pointer'} onClick={e => handleEditWall(item)} />} variant={'ghost'} colorScheme="gray" />
                  </Tooltip>
                </HStack></Td>
              </Tr>

            ))
          }
        </Tbody>
      </Table>

      <Modal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          {/* <ModalCloseButton /> */}
          <ModalBody>
            <Text fontWeight={'600'}>آیا از حذف {selectedItem?.name} مطمئن هستید؟</Text>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' onClick={onCloseDelete}>لغو</Button>
            <Button colorScheme='red' mr={3} onClick={e => handleDeleteItem()} isLoading={isMutatingDelete} >
              حذف
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </TableContainer>
  );
}
