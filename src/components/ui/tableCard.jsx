import React from 'react'

import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Card,
  CardHeader,
  HStack,
  Text,
  Divider,
} from '@chakra-ui/react'
import { GoDeviceCameraVideo } from "react-icons/go";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

const TableCard = () => {
  return (
    <TableContainer as={Card} variant={'outline'} minHeight={'346px'} borderRadius={'15px'}>
      <CardHeader as={HStack} w={'100%'} justifyContent={'space-between'}>
        <HStack>
          <GoDeviceCameraVideo fontSize={'20px'} />
          <Text textStyle={'titleText'} fontSize={'18px'} lineHeight={'38px'}>دوربین ها</Text>
        </HStack>
        <MdOutlineKeyboardArrowLeft fontSize={'20px'} />
      </CardHeader>
      <Divider />

      <Table variant='simple'>
        <Thead>
          <Tr>
            <Th>To convert</Th>
            <Th>into</Th>
            <Th isNumeric>multiply by</Th>
          </Tr>
        </Thead>
        <Tbody>
          <Tr>
            <Td>inches</Td>
            <Td>millimetres (mm)</Td>
            <Td isNumeric>25.4</Td>
          </Tr>
          <Tr>
            <Td>feet</Td>
            <Td>centimetres (cm)</Td>
            <Td isNumeric>30.48</Td>
          </Tr>
          <Tr>
            <Td>yards</Td>
            <Td>metres (m)</Td>
            <Td isNumeric>0.91444</Td>
          </Tr>
        </Tbody>
      </Table>
    </TableContainer>
  )
}

export default TableCard
