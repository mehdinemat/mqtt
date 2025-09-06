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
  CardBody,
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
        <IconButton icon={<MdOutlineKeyboardArrowLeft />} fontSize={'20px'} onClick={e => handleViewCameraClick()} colorScheme='gray' variant={'ghost'} _focus={{outline:'none'}}/>
      </CardHeader>
      <Divider />

      <CardBody>
        <Table variant="unstyled">
          <Thead mb={'20px'} borderBottom={'none'}>
            <Tr bg="#F7F7F7" borderRadius={'8px'}>
              <Th color="gray.700"
                borderTopRightRadius="8px"
                borderBottomRightRadius="8px" fontSize={'14px'}>نام</Th>
              <Th fontSize={'14px'}>آخرین فعالیت</Th>
              {/* <Th color="gray.700"
                borderTopLeftRadius="8px"
                borderBottomLeftRadius="8px" fontSize={'14px'}>وضعیت</Th> */}
            </Tr>
          </Thead>
          <Tbody>
            {
              data?.map((item) => (
                <Tr>
                  <Td ><Text fontSize={'14px'} >{toPersianDigits(item?.analytics?.[0]?.cameraname)}</Text></Td>
                  {/* <Td color={'gray.600'}>millimetres (mm)</Td> */}
                  <Td >{localizeTimeUnits(toPersianDigits(item?.analytics?.[0]?.uptime))}</Td>
                </Tr>
              ))
            }
          </Tbody>
        </Table>
      </CardBody>
    </TableContainer>
  )
}

export default TableCard
