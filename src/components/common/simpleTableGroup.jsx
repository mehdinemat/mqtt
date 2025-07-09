import { Button, HStack, Spinner, Table, TableContainer, Tbody, Td, Th, Thead, Tooltip, Tr } from '@chakra-ui/react'
import React from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { IoAdd, IoEyeOutline } from 'react-icons/io5'
import { PiTrashSimpleLight } from 'react-icons/pi'
import { IoRemoveCircleSharp } from "react-icons/io5";

const SimpelTableGroup = ({ header, data }) => {
  console.log(data)
  return (
    <TableContainer>
      <HStack w={'100%'} justifyContent={'end'}>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} >ویرایش کردن گروه</Button>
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
                <Td>{item?.name}</Td>
                <Td>{item?.username}</Td>
                <Td>{item?.role}</Td>
                <Td>{item?.groups || 0}</Td>
                <Td>{item?.devices?.length || 0}</Td>
                <Td>{item?.isActive ? <IoIosCheckmarkCircle color='green' fontSize={'20px'} /> : <IoRemoveCircleSharp color='red' fontSize={'20px'} />}</Td>
                <Td><HStack>
                  <Tooltip label='نمایش'>
                    <IoEyeOutline fontSize={'15px'} cursor={'pointer'} />
                  </Tooltip>
                  <Tooltip label='حذف'>
                    {<PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} />}
                  </Tooltip>
                  <Tooltip label="ویرایش">
                    <FiEdit2 fontSize={'15px'} cursor={'pointer'} />
                  </Tooltip>
                </HStack></Td>
              </Tr>

            ))
          }
        </Tbody>
      </Table>

    </TableContainer>
  )
}

export default SimpelTableGroup
