import { Badge, Button, FormControl, FormLabel, HStack, IconButton, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tooltip, Tr, useDisclosure, useToast, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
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
import { useForm } from 'react-hook-form'
import axios from 'axios'
import moment from 'moment-jalaali';
import useSWRMutation from 'swr/mutation'

moment.loadPersian({ dialect: 'persian-modern', usePersianDigits: false });


const fetcher = (url) => {
  return axios.get(url, { headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTM1OTQ1NDEsImlkIjp7InVzZXJuYW1lIjoicm9vdCIsInBhc3N3b3JkIjoiIiwicm9sZSI6ImFkbWluIn0sIm9yaWdfaWF0IjoxNzUzNTA4MTQxfQ.mBueN7Tx0H4RJ7D-cGRVFfgqgslJ40byO1I9mnDf72g' } })
}

const postRequest = (url, { arg }) => {
  return axios.post(url, arg, { headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTM1OTQ1NDEsImlkIjp7InVzZXJuYW1lIjoicm9vdCIsInBhc3N3b3JkIjoiIiwicm9sZSI6ImFkbWluIn0sIm9yaWdfaWF0IjoxNzUzNTA4MTQxfQ.mBueN7Tx0H4RJ7D-cGRVFfgqgslJ40byO1I9mnDf72g' } })
}

const putRequest = (url, { arg: { id, ...data } }) => {
  axios.put(url + id, data, { headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTM1OTQ1NDEsImlkIjp7InVzZXJuYW1lIjoicm9vdCIsInBhc3N3b3JkIjoiIiwicm9sZSI6ImFkbWluIn0sIm9yaWdfaWF0IjoxNzUzNTA4MTQxfQ.mBueN7Tx0H4RJ7D-cGRVFfgqgslJ40byO1I9mnDf72g' } })

}

const deleteRequest = (url, { arg: { id, ...data } }) => {
  return axios.delete(url + id, { headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTM1OTQ1NDEsImlkIjp7InVzZXJuYW1lIjoicm9vdCIsInBhc3N3b3JkIjoiIiwicm9sZSI6ImFkbWluIn0sIm9yaWdfaWF0IjoxNzUzNTA4MTQxfQ.mBueN7Tx0H4RJ7D-cGRVFfgqgslJ40byO1I9mnDf72g' } })
}

const Index = () => {

  const toast = useToast()

  const navigate = useNavigate()

  const [streamType, setStreamType] = useState([{ type: 'hd', key: '' }])

  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)


  const { data: dataCameras, isLoading: isLoadingCameras, mutate } = useSWR(`https://factory.k.ibagher.ir/api/deployments/services`, fetcher)

  const { trigger, isMutating: isMutatingAdd } = useSWRMutation(`https://factory.k.ibagher.ir/api/config`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onClose()
      mutate()
    }
  })

  const { trigger: triggerUpdate, isMutating: isMutatingUpdate } = useSWRMutation(`https://factory.k.ibagher.ir/api/config`, putRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onClose()
      mutate()
    }
  })

  const { trigger: triggerDelete, isMutating: isMutatingDelete } = useSWRMutation(`https://factory.k.ibagher.ir/api/deployments/`, deleteRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
    }
  })

  const [search, setSearch] = useState('')
  const [edit, setEdit] = useState(null)

  const { isOpen, onOpen, onClose } = useDisclosure('')

  const { register, setValue, getValues, handleSubmit, reset } = useForm()

  const handleCameraDetails = (item) => {
    navigate(`/cameras_details/${item?.key}`)
  }

  const filteredData = dataDevice && dataDevice.filter(item =>
    item.analytics[0]?.cameraname?.toLowerCase().includes(search.toLowerCase())
  );

  const convertToJalali = (dateString) => {
    return moment(dateString).format('jYYYY/jMM/jDD');
  }

  const handleSend = (e) => {
    trigger({
      capture: {
        ipcamera: {
          rtsp: e?.rtsp
        }
      },
      name: e?.name
    })

  }

  const handleEditCameraSend = (e) => {
    triggerUpdate({
      ...{
        capture: {
          ipcamera: {
            rtsp: e?.rtsp
          }
        },
        name: e?.name
      }, id: edit?.deploy_name
    })

  }
  const handleEditCameras = (item) => {
    setEdit(item)
    setValue('name', item?.deploy_name)
    onOpen()
  }

  const handleDeleteCameras = (item) => {
    triggerDelete({ id: item?.deploy_name })
  }

  useEffect(() => {
    if (!isOpen) {
      reset()
    }
  }, [isOpen])

  return (
    <div>
      <HStack w={"100%"} justifyContent={"space-between"}>
        <Input w={"200px"} placeholder="جست و جو..." onChange={e => setSearch(e.target.value)} />
        <Button onClick={onOpen}>اضافه کردن دوربین</Button>
      </HStack>
      <TableContainer>
        <Table variant="simple" mt={'24px'}>
          <Thead bg="gray.50"> {/* Gray header */}
            <Tr>
              <Th>نام</Th>
              <Th>تاریخ ساخت</Th>
              <Th>Image</Th>
              <Th>Replicas</Th>
              {/* <Th>وضعیت</Th>
              <Th>ONVIF</Th> */}
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {
              dataCameras?.data?.data?.map((item) => (
                <Tr>
                  <Td>{item?.deploy_name}</Td>
                  <Td>{convertToJalali(item?.creation)}</Td>
                  <Td >{item?.image}</Td>
                  <Td><Badge colorScheme='green' borderRadius={'10px'}>{item?.available_replicas}/{item?.total_replicas}</Badge></Td>
                  {/* <Td>{item?.active ? <Badge>فعال</Badge> : 'غیرفعال'}</Td>
                  <Td>{item?.analytics?.[0]?.onvif ? <IoClose /> : <IoCheckmarkDone />}</Td> */}
                  <Td>
                    {/* <Popover trigger="hover">
                      <PopoverTrigger>
                        <IconButton icon={<LuEye fontSize={'15px'} cursor={'pointer'} />} colorScheme="gray" variant={'ghost'} _focus={{ outline: 'none' }} />
                      </PopoverTrigger>
                      <PopoverContent>
                        <PopoverArrow />
                        <PopoverBody>

                          <VideoCard deviceKey={item?.key} name={'key?.cameraname'} col={'filters?.group_filter'} hasHeader={false} top="20px" setStreamType={setStreamType} streamType={{ type: 'sd', key: '' }} st={streamType} src={false} haveQuality={false} loading={true} />
                        </PopoverBody>
                      </PopoverContent>
                    </Popover> */}
                    {/* {!item?.active ? <IconButton icon={<LuEye fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' /> : <IconButton icon={<LuEyeClosed fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' />} */}
                    <IconButton icon={<FiEdit2 fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' _focus={{ outline: 'none' }} onClick={e => handleEditCameras(item)} />
                    <IconButton icon={<PiTrashSimpleThin fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' _focus={{ outline: 'none' }} onClick={e => handleDeleteCameras(item)} />
                    <IconButton icon={<MdOutlineKeyboardArrowLeft fontSize={'20px'} />} variant={'ghost'} colorScheme='gray' onClick={e => handleCameraDetails(item)} _focus={{ outline: 'none' }} />
                  </Td>
                </Tr>
              ))
            }
          </Tbody>
        </Table>
      </TableContainer>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(edit ? handleEditCameraSend : handleSend)}>
          <ModalHeader>اضافه کردن دوربین</ModalHeader>
          <ModalBody as={VStack}>

            <FormControl>
              <FormLabel >نام دوربین</FormLabel>
              <Input {...register('rtsp')} />
            </FormControl>
            <FormControl>
              <FormLabel >اتصال RTSP</FormLabel>
              <Input {...register('name')} />
            </FormControl>

          </ModalBody>

          <ModalFooter>
            <Button variant='ghost'>بستن</Button>
            <Button colorScheme='blue' mr={3} onClick={onClose} type='submit' isLoading={isMutatingAdd}>
              افزودن
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </div>
  )
}

export default Index
