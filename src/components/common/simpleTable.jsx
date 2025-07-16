import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip, Spinner, useDisclosure } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import { baseUrl } from "../../lib/api";
import { useForm } from "react-hook-form";
import { useState } from "react";


const deleteRequest = (url, { arg: { id, ...data } }) => {
  return axios.delete(baseUrl + url + id, {
    headers: { Authorization: localStorage.getItem('token') }
  })
}

export default function SimpleTable({ header, tableList, data, mutate }) {

  const [search, setSearch] = useState('')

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

  const handleDeleteWall = (id) => {
    triggerDeleteWall({ id: id })
  }

  const handleEditWall = (item) => {
    setValueWall('name', item?.name)
    setValueWall('description', item?.description)
    setValueWall('pass_code', item?.pass_code)
    onOpen()
  }

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  console.log(filteredData)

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
                <Td><HStack>
                  <Tooltip label='نمایش'>
                    <IoEyeOutline fontSize={'15px'} cursor={'pointer'} />
                  </Tooltip>
                  <Tooltip label='حذف'>
                    {isMutatingDelete ? <Spinner /> : <PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} onClick={e => handleDeleteWall(item?.id)} />}
                  </Tooltip>
                  <Tooltip label="ویرایش">
                    <FiEdit2 fontSize={'15px'} cursor={'pointer'} onClick={e => handleEditWall(item)} />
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
