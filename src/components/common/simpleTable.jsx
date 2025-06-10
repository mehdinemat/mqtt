import { Table, Thead, Tbody, Tr, Th, Td, TableContainer } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'

export default function SimpleTable({ header, tableList }) {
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
            tableList?.map((val, index) => (
              <Tr>
                {header?.map((item) => (
                  <Td>{val?.[item?.key]}</Td>
                ))}
              </Tr>
            ))
          }
        </Tbody>
      </Table>
    </TableContainer>
  );
}
