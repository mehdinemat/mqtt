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
  IconButton,
} from '@chakra-ui/react'
import { GoDeviceCameraVideo } from "react-icons/go";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import toPersianDigits from '../common/PersianNumberConverter';

const TableCard = ({ data }) => {

  const navigate = useNavigate()

  const handleViewCameraClick = () => {
    navigate('/cameras')
  }

  function localizeTimeUnits(input) {
    return input
      .replace(/days?/gi, 'روز')
      .replace(/minutes?/gi, 'دقیقه')
      .replace(/hours?/gi, 'ساعت');
  }

  return (
    <TableContainer as={Card} variant={'outline'} minHeight={'346px'} borderRadius={'15px'}>
      <CardHeader as={HStack} w={'100%'} justifyContent={'space-between'}>
        <HStack>
          <GoDeviceCameraVideo fontSize={'20px'} />
          <Text textStyle={'titleText'} fontSize={'18px'} lineHeight={'38px'}>دوربین ها</Text>
        </HStack>
        <IconButton icon={<MdOutlineKeyboardArrowLeft />} fontSize={'20px'} onClick={e => handleViewCameraClick()} colorScheme='gray' variant={'ghost'} />
      </CardHeader>
      <Divider />

      <Table variant='simple'>
        <Thead>
          <Tr>
            <Th>درایو</Th>
            <Th>آخرین زمان آنلاین</Th>
            <Th >مدت زمان فعال بودن</Th>
          </Tr>
        </Thead>
        <Tbody>
          {
            data?.map((item) => (
              <Tr>
                <Td>{toPersianDigits(item?.analytics?.[0]?.cameraname)}</Td>
                <Td>millimetres (mm)</Td>
                <Td >{localizeTimeUnits(toPersianDigits(item?.analytics?.[0]?.uptime))}</Td>
              </Tr>
            ))
          }
        </Tbody>
      </Table>
    </TableContainer>
  )
}

export default TableCard
