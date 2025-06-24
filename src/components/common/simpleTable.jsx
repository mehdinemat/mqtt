import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";

export default function SimpleTable({ header, tableList, data }) {
  return (
    <TableContainer>
      <SearchWallBar />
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
                <Td>{item?.sites?.[0]}</Td>
                <Td>{item?.cameras?.[0]}</Td>
                <Td>{item?.groups?.[0]}</Td>
                <Td><IoIosCheckmarkCircle color='green' fontSize={'20px'} /></Td>
                <Td><HStack>
                  <Tooltip label='نمایش'>
                    <IoEyeOutline fontSize={'15px'} cursor={'pointer'} />
                  </Tooltip>
                  <Tooltip label='حذف'>
                    <PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} />
                  </Tooltip>
                  <Tooltip  label="ویرایش">
                  <FiEdit2 fontSize={'15px'} cursor={'pointer'} />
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
