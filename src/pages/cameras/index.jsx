import { Badge, Button, HStack, IconButton, Input, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tooltip, Tr } from '@chakra-ui/react'
import React, { useState } from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { IoIosCheckmarkCircle } from 'react-icons/io'
import { IoCheckmarkDone, IoClose, IoEyeOutline } from 'react-icons/io5'
import { PiTrashSimpleLight } from 'react-icons/pi'
import useSWR from 'swr'
import { LuEyeClosed, LuEye } from "react-icons/lu";
import { PiTrashSimpleThin } from "react-icons/pi";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { useNavigate } from 'react-router-dom'
import VideoCard from '../../components/ui/videoCard'
import toPersianDigits from '../../components/common/PersianNumberConverter'

const Index = () => {
  const navigate = useNavigate()

  const [streamType, setStreamType] = useState([{ type: 'hd', key: '' }])

  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)

  const [search, setSearch] = useState('')

  const handleCameraDetails = (item) => {
    navigate(`/cameras_details/${item?.key}`)
  }

  console.log(dataDevice)
  const filteredData = dataDevice && dataDevice.filter(item =>
    item.analytics[0]?.cameraname?.toLowerCase().includes(search.toLowerCase())
  );
  console.log(filteredData)

  return (
    <div>
      <HStack w={"100%"} justifyContent={"space-between"}>
        <Input w={"200px"} placeholder="جست و جو..." onChange={e => setSearch(e.target.value)} />
        {/* <Button>اضافه کردن دوربین</Button> */}
      </HStack>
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
              filteredData?.map((item) => (
                <Tr>
                  <Td>{toPersianDigits(item?.analytics?.[0]?.cameraname)}</Td>
                  <Td>{item?.analytics?.[0]?.address?.region}</Td>
                  <Td ></Td>
                  <Td></Td>
                  <Td>{item?.active ? <Badge>فعال</Badge> : 'غیرفعال'}</Td>
                  <Td>{item?.analytics?.[0]?.onvif ? <IoClose /> : <IoCheckmarkDone />}</Td>
                  <Td>
                    <Popover trigger="hover">
                      <PopoverTrigger>
                        <IconButton icon={<LuEye fontSize={'15px'} cursor={'pointer'} />} colorScheme="gray" variant={'ghost'} _focus={{ outline: 'none' }} />
                      </PopoverTrigger>
                      <PopoverContent>
                        <PopoverArrow />
                        <PopoverBody>

                          <VideoCard deviceKey={item?.key} name={'key?.cameraname'} col={'filters?.group_filter'} hasHeader={false} top="20px" setStreamType={setStreamType} streamType={{ type: 'sd', key: '' }} st={streamType} src={false} haveQuality={false} loading={true} />
                        </PopoverBody>
                      </PopoverContent>
                    </Popover>
                    {/* {!item?.active ? <IconButton icon={<LuEye fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' /> : <IconButton icon={<LuEyeClosed fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' />} */}
                    <IconButton icon={<PiTrashSimpleThin fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' _focus={{ outline: 'none' }} />
                    <IconButton icon={<MdOutlineKeyboardArrowLeft fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' onClick={e => handleCameraDetails(item)} _focus={{ outline: 'none' }} />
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
