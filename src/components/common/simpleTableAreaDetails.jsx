import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip, Spinner, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, Tabs, TabList, Tab, TabPanels, TabPanel, Grid, GridItem, VStack, Text, Input, FormControl, Switch, FormLabel, Button, Badge, ModalFooter, useToast, IconButton, Popover, PopoverTrigger, PopoverContent, PopoverArrow, PopoverCloseButton, PopoverHeader, PopoverBody, InputRightElement, InputGroup } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosArrowBack, IoIosCheckmarkCircle, IoIosCloseCircleOutline } from "react-icons/io";
import { IoAdd, IoCheckmark, IoClose, IoEyeOutline, IoRemove, IoSearch } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import { baseUrl } from "../../lib/api";
import { Controller, useForm } from "react-hook-form";
import MultiSelectComboBox from "./MultiSelectCombobox";
import useSWR from "swr";
import { useNavigate } from "react-router-dom";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import VideoCard from "../ui/videoCard";
import { useState } from "react";


const deleteRequest = (url, { arg: { id, ...data } }) => {
  return axios.delete(baseUrl + url + id, {
    headers: { Authorization: localStorage.getItem('token') }
  })
}

const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: localStorage.getItem('token') }
  })
}

const options = [
  { label: 'منطقه ونک', value: 22 },
  { label: 'منطقه تهرانپارس', value: 33 },
  { label: 'منطقه آزادی', value: 44 },
];

export default function simpleTableAreaDetails({ header, tableList, data, mutate }) {
  const toast = useToast()
  const navigate = useNavigate()

  const [streamType, setStreamType] = useState([{ type: 'hd', key: '' }])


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
  const { trigger: triggerDevice, isMutating: isMutatingDevice } = useSWRMutation(`videowalls`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت.',
        description: "درایو با موفقیت اضافه شد.",
        status: 'success',
        duration: 6000,
        isClosable: true,
      })
      onClose()
    }
  })

  const { data: dataDevice, isLoading: isLsoadingDevice } = useSWR(`devices`)

  const handleDeleteWall = (id) => {
    triggerDeleteWall({ id: id })
  }

  const handleEditWall = (item) => {
    setValueWall('name', item?.name)
    setValueWall('description', item?.description)
    setValueWall('pass_code', item?.pass_code)
    onOpen()
  }

  const onSubmitWall = (e) => {
    console.log('test')
    triggerDevice(e)
  }
  const handleGroupDetails = (key) => {
    navigate(`/cameras_details/${key}`)
  }

  return (
    <TableContainer w={'100%'}>
      <HStack w={'100%'} alignItems={'end'} justifyContent={'end'}>
        <InputGroup w={'300px'} >
          <InputRightElement
            pointerEvents="none"
            children={<IoSearch color="#A3A3A3" fontSize={'20px'} />}
          />
          <Input type="text" placeholder="جستجو دوربین" textIndent={'20px'} borderRadius={'8px'} onChange={e => setSearch(e.target.value)} />
        </InputGroup>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} onClick={onOpen}>ویرایش کردن منطقه</Button>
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
                <Td>{item?.analytics?.[0]?.cameraname}</Td>
                <Td>{item?.latestMediaTimestamp}</Td>
                <Td>{item?.analytics?.[0]?.uptime}</Td>
                <Td>online</Td>
                <Td>{item?.analytics?.[0]?.onvif == 'false' ? <IoClose color="red" /> : <IoCheckmark />}</Td>
                <Td><HStack>
                  <Popover trigger="hover">
                    <PopoverTrigger>
                      <IconButton icon={<LuEye fontSize={'15px'} cursor={'pointer'} />} colorScheme="gray" variant={'ghost'} />
                    </PopoverTrigger>
                    <PopoverContent>
                      <PopoverArrow />
                      <PopoverBody>

                        <VideoCard deviceKey={item?.key} name={'key?.cameraname'} col={'filters?.group_filter'} hasHeader={false} top="20px" setStreamType={setStreamType} streamType={{ type: 'sd', key: '' }} st={streamType} src={false} haveQuality={false} loading={true}/>
                      </PopoverBody>
                    </PopoverContent>
                  </Popover>
                  {/* <Tooltip label='حذف'>
                    {isMutatingDelete ? <Spinner /> : <IconButton icon={<PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} onClick={e => handleDeleteWall(item?.id)} />} colorScheme="gray" variant={'ghost'} />}
                  </Tooltip> */}
                  <Tooltip label='نمایش'>
                    <IconButton icon={<IoIosArrowBack />} colorScheme='gray' variant={'ghost'} onClick={e => handleGroupDetails(item?.key)} />
                  </Tooltip>


                </HStack></Td>
                {/* <Td>{item?.role}</Td>
                <Td>{item?.groups || 0}</Td>
                <Td>{item?.sites || 0}</Td>
                <Td>{item?.devices || 0}</Td>
                <Td>{item?.isActive ? <IoIosCheckmarkCircle color='green' fontSize={'20px'} /> : <IoIosCheckmarkCircle color='red' fontSize={'20px'} />}</Td>
                <Td><HStack>
                  <Tooltip label='حذف'>
                    {isMutatingDelete ? <Spinner /> : <PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} onClick={e => handleDeleteWall(item?.id)} />}
                  </Tooltip>
                  <Tooltip label="ویرایش">
                    <FiEdit2 fontSize={'15px'} cursor={'pointer'} onClick={e => handleEditWall(item)} />
                  </Tooltip>
                  <Tooltip label='نمایش'>
                    <IconButton icon={<IoIosArrowBack />} colorScheme='gray' variant={'ghost'} onClick={e => handleGroupDetails()} />
                  </Tooltip>
                </HStack></Td> */}
              </Tr>

            ))
          }
        </Tbody>
      </Table>


      <Modal isOpen={isOpen} onClose={onClose} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>ویرایش منطقه</ModalHeader>
          <ModalBody>

            <Tabs>
              <TabList>
                <Tab>اطلاعات</Tab>
                <Tab>دوربین و گروه</Tab>
                <Tab>تنظیمات</Tab>
              </TabList>

              <TabPanels>
                <TabPanel>
                  <Text fontSize={'14px'} color={'gray.600'}>منطقه ‌ها ابزار مفیدی برای سازماندهی دوربین‌های شما در مکان‌های مختلف و اختصاص مجوزهای مختلف به چندین حساب کاربری هستند.</Text>
                  <Grid templateColumns='repeat(2, 1fr)' gap={6} mt={'24px'}>
                    <GridItem>
                      <VStack w={'100%'} alignItems={'start'}>

                        <Text fontSize={"16px"} color={"gray.900"}>
                          اطلاعات منطقه
                        </Text>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            نام
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                        </FormControl>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            توضیحات
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                        </FormControl>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            آدرس
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                        </FormControl>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            رنگ نشان
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                        </FormControl>
                      </VStack>
                    </GridItem>
                    <GridItem>
                      <VStack w={'100%'} alignItems={'start'} fontSize={'16px'} color={'gray.900'}>
                        <Text>نمای کلی مجوزها</Text>
                        <VStack w={'100%'} alignItems={'start'}>
                          <HStack mt={'8px'}>
                            {/* <IconButton icon={}/> */}
                            <Text fontSize={'14px'}>دسترسی گروهی</Text>
                          </HStack>
                          <Text fontSize={'10px'} fontWeight={'400'}>هیچ گروهی انتخاب نشده است، برای انتخاب یک یا چند گروه، برگه مجوزها را انتخاب کنید.</Text>

                        </VStack>
                        <VStack alignItems={'start'}>
                          <HStack mt={'8px'}>
                            {/* <IconButton icon={}/> */}
                            <Text fontSize={'14px'}>دسترسی دوربین</Text>
                          </HStack>
                          <HStack>
                            <Button variant={'outline'} colorScheme='gray' size={'sm'}>منطقه 1</Button>
                            <Button variant={'outline'} colorScheme='gray' size={'sm'}>منطقه 1</Button>
                            <Button variant={'outline'} colorScheme='gray' size={'sm'}>منطقه 1</Button>
                            <Button variant={'outline'} colorScheme='gray' size={'sm'}>منطقه 1</Button>
                          </HStack>
                        </VStack>
                      </VStack>
                    </GridItem>
                  </Grid>
                </TabPanel>
                <TabPanel>
                  <VStack w={'100%'} alignItems={'start'} mt={'17px'}>
                    <Text color={'gray.600'} fontSize={'14px'} fontWeight={'500'}>منطقه ‌ها ابزار مفیدی برای سازماندهی دستگاه‌های شما در مکان‌های مختلف و اختصاص مجوزهای مختلف به چندین حساب کاربری هستند.</Text>
                  </VStack>
                  <Grid templateColumns='repeat(2, 1fr)' gap={6} mt={'32px'}>
                    <GridItem>
                      <Text color={'gray.900'} fontSize={'16px'} fontWeight={'700'}>مدیریت دسترسی گروه</Text>
                      <Text color={'gray.600'} fontSize={'12px'} fontWeight={'500'} mt={'8px'}>گروه‌های دوربین شامل چندین دوربین هستند.</Text>
                      <Controller
                        name="cameras"
                        control={control}
                        render={({ field }) => (
                          <MultiSelectComboBox
                            data={dataDevice}
                            options={options}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </GridItem>
                    <GridItem>
                      <Text color={'gray.900'} fontSize={'16px'} fontWeight={'700'}>دسترسی به دوربین (۵)</Text>
                      <Text color={'gray.600'} fontSize={'12px'} fontWeight={'500'} mt={'8px'}>شما می توانید دوربین های فردی را به یک منطقه خاص اختصاص دهید.</Text>

                      <Controller
                        name="cameras"
                        control={control}
                        render={({ field }) => (
                          <MultiSelectComboBox
                            data={[]}
                            options={options}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </GridItem>
                  </Grid>
                </TabPanel>
                <TabPanel>
                  <Text color={'gray.600'} fontSize={'14px'} fontWeight={'500'}>اگر منطقه ‌های شما پراکنده هستند، توصیه می‌شود آنها را به یک مخزن اختصاصی یا ارائه‌دهنده فضای ذخیره‌سازی در همان منطقه متصل کنید. با تعریف یک مخزن خاص و از نظر جغرافیایی نزدیک، هنگام بارگیری ضبط‌ها، شاهد افزایش عملکرد خواهید بود.</Text>
                  <Grid templateColumns='repeat(2, 1fr)' gap={6} mt={'17px'}>
                    <GridItem>
                      <Text fontSize={'16px'} color={'gray.900'} mt={'23px'}>به مخزن اختصاصی متصل شوید</Text>

                      <FormControl mt={'8px'}>
                        <Text fontSize={"12px"} color={"gray.600"}>
                          مخزن URI
                        </Text>
                        <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                      </FormControl>
                      <FormControl mt={'8px'}>
                        <Text fontSize={"12px"} color={"gray.600"}>
                          کلید دسترسی
                        </Text>
                        <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                      </FormControl>
                      <FormControl mt={'8px'}>
                        <Text fontSize={"12px"} color={"gray.600"}>
                          کلید مخفی
                        </Text>
                        <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} />
                      </FormControl>
                      <HStack w={'100%'} justifyContent={'end'}>
                        <Button mt={'26px'}>تست اتصال</Button>
                      </HStack>
                    </GridItem>
                  </Grid>
                </TabPanel>
              </TabPanels>
            </Tabs>

          </ModalBody>

          <ModalFooter>
            <Button ml={3} onClick={onClose} colorScheme='gray' variant='outline'>
              لغو تغییرات
            </Button>
            <Button colorScheme='blue'>اعمال تغییرات</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </TableContainer>
  );
}
