import { Badge, HStack, IconButton, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tooltip, Tr } from '@chakra-ui/react'
import React from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { IoCheckmarkDone, IoClose, IoEyeOutline } from 'react-icons/io5'
import { PiTrashSimpleLight } from 'react-icons/pi'
import useSWR from 'swr'
import { LuEyeClosed, LuEye } from "react-icons/lu";
import { PiTrashSimpleThin } from "react-icons/pi";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { useNavigate } from 'react-router-dom'

const Index = () => {
  const navigate = useNavigate()
  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)


  const handleCameraDetails = (item) => {
    navigate(`/cameras_details/${item?.key}`)
  }

  return (
    <div>
      <TableContainer>
        <Table variant="simple" mt={'24px'}>
          <Thead bg="gray.50"> {/* Gray header */}
            <Tr>
              <Th>نام</Th>
              <Th>منطقه</Th>
              <Th>آخرین فعالیت</Th>
              <Th>بیشترین فعالیت</Th>
              <Th>وضعیت</Th>
              <Th>ONVIF</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {
              dataDevice?.map((item) => (
                <Tr>
                  <Td>{item?.analytics?.[0]?.cameraname}</Td>
                  <Td>{item?.analytics?.[0]?.address?.region}</Td>
                  <Td ></Td>
                  <Td></Td>
                  <Td>{item?.active ? <Badge>فعال</Badge> : 'غیرفعال'}</Td>
                  <Td>{item?.analytics?.[0]?.onvif ? <IoClose /> : <IoCheckmarkDone />}</Td>
                  <Td>
                    {!item?.active ? <IconButton icon={<LuEye fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' /> : <IconButton icon={<LuEyeClosed fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' />}
                    <IconButton icon={<PiTrashSimpleThin fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' />
                    <IconButton icon={<MdOutlineKeyboardArrowLeft fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' onClick={e => handleCameraDetails(item)} />
                  </Td>
                </Tr>
              ))
            }
          </Tbody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default Index
