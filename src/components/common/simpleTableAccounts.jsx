import { Table, Thead, Tbody, Tr, Th, Td, TableContainer, HStack, Tooltip, Spinner, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, Tabs, TabList, Tab, TabPanels, TabPanel, Grid, GridItem, VStack, Text, Input, FormControl, Switch, FormLabel, Button, Badge, ModalFooter, useToast, IconButton } from "@chakra-ui/react";
import SearchWallBar from './searchWallbar'
import { IoIosArrowBack, IoIosCheckmarkCircle } from "react-icons/io";
import { IoAdd, IoEyeOutline } from "react-icons/io5";
import { PiTrashSimpleLight } from "react-icons/pi";
import { FiEdit2 } from "react-icons/fi";
import useSWRMutation from "swr/mutation";
import axios from "axios";
import api, { baseUrl } from "../../lib/api";
import { Controller, useForm } from "react-hook-form";
import MultiSelectComboBox from "./MultiSelectCombobox";
import useSWR from "swr";
import { useNavigate } from "react-router-dom";


const deleteRequest = (url, { arg: { id, ...data } }) => {
  return api.delete(baseUrl + url + id)
}

const postRequest = (url, { arg }) => {
  return api.post(baseUrl + url, arg)
}

const options = [
  { label: 'منطقه ونک', value: 22 },
  { label: 'منطقه تهرانپارس', value: 33 },
  { label: 'منطقه آزادی', value: 44 },
];

export default function SimpleTableAccount({ header, tableList, data, mutate, group = false }) {
  const toast = useToast()
  const navigate = useNavigate()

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

  const { trigger: triggerDeleteWall, isMutating: isMutatingDelete } = useSWRMutation(`user/accounts/`, deleteRequest, {
    onSuccess: () => {
      mutate()
    }
  })
  const { trigger: triggerDevice, isMutating: isMutatingDevice } = useSWRMutation(`accounts`, postRequest, {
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
    onOpen()
    setValueWall('name', item?.name)
    setValueWall('description', item?.description)
    setValueWall('pass_code', item?.pass_code)
  }

  const onSubmitWall = (e) => {
    triggerDevice(e)
  }
  const handleGroupDetails = () => {
    navigate('/groups/143')
  }

  return (
    <TableContainer w={'100%'}>
      <HStack w={'100%'} justifyContent={'end'}>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} onClick={onOpen}>اضافه کردن حساب</Button>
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
            group
              ? data?.map((item) => (
                <Tr>
                  <Td>{item?.firstname} {item?.lastname}</Td>
                  <Td>{item?.groups || 0}</Td>
                  <Td>{item?.isActive ? <IoIosCheckmarkCircle color='green' fontSize={'20px'} /> : <IoIosCheckmarkCircle color='red' fontSize={'20px'} />}</Td>
                  <Td><HStack gap={0}>
                    <Tooltip label="ویرایش">
                      <IconButton icon={<FiEdit2 fontSize={'15px'} />} onClick={e => handleEditWall(item)} variant={'ghost'} colorScheme="gray" />

                    </Tooltip>
                    <Tooltip label='حذف'>
                      {isMutatingDelete ? <Spinner /> : <IconButton icon={<PiTrashSimpleLight fontSize={'15px'} />} onClick={e => handleDeleteWall(item?.id)} variant={'ghost'} colorScheme="gray" />

                      }
                    </Tooltip>
                    <Tooltip label='نمایش'>
                      <IconButton icon={<IoIosArrowBack />} colorScheme='gray' variant={'ghost'} onClick={e => handleGroupDetails()} />
                    </Tooltip>
                  </HStack></Td>
                </Tr>
              ))
              : data?.map((item) => (
                <Tr>
                  <Td>{item?.firstname} {item?.lastname}</Td>
                  <Td>{item?.username}</Td>
                  <Td>{item?.role}</Td>
                  <Td>{item?.groups || 0}</Td>
                  <Td>{item?.sites || 0}</Td>
                  <Td>{item?.devices || 0}</Td>
                  <Td>{item?.isActive ? <IoIosCheckmarkCircle color='green' fontSize={'20px'} /> : <IoIosCheckmarkCircle color='red' fontSize={'20px'} />
                  }</Td>
                  <Td><HStack gap={0}>
                    <Tooltip label='حذف'>
                      {isMutatingDelete ? <Spinner /> : <IconButton icon={<PiTrashSimpleLight fontSize={'15px'} />} onClick={e => handleDeleteWall(item?.id)} variant={'ghost'} colorScheme="gray" />}
                    </Tooltip>
                    <Tooltip label="ویرایش">
                      <IconButton icon={<FiEdit2 fontSize={'15px'} />} onClick={e => handleEditWall(item)} variant={'ghost'} colorScheme="gray" />
                    </Tooltip>
                    <Tooltip label='نمایش'>
                      <IconButton icon={<IoIosArrowBack />} colorScheme='gray' variant={'ghost'} onClick={e => handleGroupDetails()} />
                    </Tooltip>
                  </HStack></Td>
                </Tr>
              ))
          }
        </Tbody>
      </Table>

      <Modal isOpen={isOpen} onClose={onClose} size={'4xl'}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(onSubmitWall)}>
          <ModalHeader>افزودن حساب</ModalHeader>
          <ModalBody >

            <Tabs >
              <TabList>
                <Tab>اطلاعات</Tab>
                <Tab>مجوز ها</Tab>
              </TabList>

              <TabPanels>
                <TabPanel>

                  <Grid templateColumns='repeat(2, 1fr)' gap={6} mt={'12px'}>
                    <GridItem>
                      <VStack w={'100%'} alignItems={'start'} fontSize={'16px'} color={'gray.900'} mt={'20px'}>
                        <Text>اطلاعات کاربر</Text>
                        <HStack>
                          <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                            <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام</Text>
                            <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                            />
                          </VStack>
                          <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                            <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام خانوادگی</Text>
                            <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                            />
                          </VStack>
                        </HStack>
                        <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                          <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام کاربری</Text>
                          <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                          />
                        </VStack>
                        <HStack>
                          <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                            <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>ایمیل</Text>
                            <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                          </VStack>
                          <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                            <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمزعبور</Text>
                            <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                          </VStack>
                        </HStack>
                        <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                          <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نقش</Text>
                          <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                        </VStack>
                        {/* <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                        <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>آیدی دیوار</Text>
                        <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                      </VStack> */}
                        <VStack w={'100%'} alignItems={'start'} mt={'32px'}>
                          <HStack dir='ltr'>
                            <FormControl display='flex' alignItems='center'>
                              <Controller
                                name="isActive"
                                control={control}
                                render={({ field: { onChange, value, ref } }) => (
                                  <Switch
                                    id="isActive"
                                    isChecked={value}
                                    onChange={(e) => onChange(e.target.checked)}
                                    ref={ref}
                                  />
                                )}
                              />
                              <FormLabel htmlFor='email-alerts' mb='0' mr={0}>
                                حساب کاربری (فعال/غیرفعال)
                              </FormLabel>
                            </FormControl>
                          </HStack>
                          <Text color={'gray.600'} fontSize={'10px'} fontWeight={'400'}>شما می‌توانید حساب کاربری را بدون حذف موقتاً غیرفعال کنید</Text>
                        </VStack>
                        <VStack w={'100%'} alignItems={'start'} mt={'32px'}>
                          <HStack dir='ltr'>
                            <FormControl display='flex' alignItems='center'>
                              <Controller
                                name="header"
                                control={control}
                                render={({ field: { onChange, value, ref } }) => (
                                  <Switch
                                    id="header"
                                    isChecked={value}
                                    onChange={(e) => onChange(e.target.checked)}
                                    ref={ref}
                                  />
                                )}
                              />
                              <FormLabel htmlFor='email-alerts' mb='0' mr={0}>
                                اجباری کردن MFA
                              </FormLabel>
                            </FormControl>
                          </HStack>
                          <Text color={'gray.600'} fontSize={'10px'} fontWeight={'400'}>تنظیم MFA برای کاربر را الزامی می‌کند.</Text>
                        </VStack>
                      </VStack>
                    </GridItem>
                    <GridItem>
                      <VStack w={'100%'} alignItems={'start'} fontSize={'16px'} color={'gray.900'}>
                        <Text fontSize={'16px'} fontWeight={'700'}>نمای کلی مجوزها</Text>
                        <VStack w={'100%'} alignItems={'start'}>
                          <HStack mt={'8px'}>
                            {/* <IconButton icon={}/> */}
                            <Text fontSize={'14px'} fontWeight={'500'}>دسترسی گروهی</Text>
                          </HStack>
                          <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >گروه ۱</Badge>
                          {/* <Text fontSize={'10px'} fontWeight={'400'}>هیچ گروهی انتخاب نشده است، برای انتخاب یک یا چند گروه، برگه مجوزها را انتخاب کنید.</Text> */}

                        </VStack>
                        <VStack alignItems={'start'}>
                          <HStack mt={'8px'}>
                            {/* <IconButton icon={}/> */}
                            <Text fontSize={'14px'} fontWeight={'500'}>دسترسی منطقه</Text>
                          </HStack>
                          <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >منطقه ۱</Badge>

                          <HStack>
                            {
                              dataDevice?.filter((item) => (data?.[0]?.devices?.includes(item?.key)))?.map((cam) => (
                                <Button variant={'outline'} colorScheme='gray' size={'sm'}>{cam?.analytics?.[0]?.cameraname}</Button>
                              ))
                            }
                          </HStack>
                        </VStack>
                        <VStack w={'100%'} alignItems={'start'}>
                          <HStack mt={'8px'}>
                            {/* <IconButton icon={}/> */}
                            <Text fontSize={'14px'} fontWeight={'500'}>دسترسی دوربین</Text>
                          </HStack>
                          <Grid templateColumns='repeat(5, 1fr)' gap={6} mt={'12px'}>
                            <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >دوربین ۱</Badge>
                            <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >دوربین ۱</Badge>
                            <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >دوربین ۱</Badge>
                            <Badge variant={'outline'} px={'13px'} borderRadius={'10px'} py={'4px'} boxShadow={'none'} border={'1px'} borderColor={'gray.200'} >دوربین ۱</Badge>
                          </Grid>
                          {/* <Text fontSize={'10px'} fontWeight={'400'}>هیچ گروهی انتخاب نشده است، برای انتخاب یک یا چند گروه، برگه مجوزها را انتخاب کنید.</Text> */}

                        </VStack>
                      </VStack>
                    </GridItem>
                  </Grid>
                </TabPanel>

                <TabPanel>
                  <VStack w={'100%'} alignItems={'start'} mt={'17px'}>
                    <Text color={'gray.600'} fontSize={'14px'} fontWeight={'500'}>مجوزهای کاربر را در زیر اختصاص دهید. هر گروه، منطقه یا دوربینی را که برای این حساب کاربری قابل دسترسی خواهد بود، انتخاب کنید:</Text>
                  </VStack>
                  <Grid templateColumns='repeat(3, 1fr)' gap={6} mt={'32px'}>
                    <GridItem>
                      <Text color={'gray.900'} fontSize={'16px'} fontWeight={'700'}>مدیریت دسترسی گروه</Text>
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
                      <Text color={'gray.900'} fontSize={'16px'} fontWeight={'700'}>مدیریت دسترسی به منطقه (۱)</Text>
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
                    <GridItem>
                      <Text color={'gray.900'} fontSize={'16px'} fontWeight={'700'}>دسترسی به دوربین (۵)</Text>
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


              </TabPanels>
            </Tabs>

          </ModalBody>

          <ModalFooter>
            <Button variant='outline' colorScheme='gray' onClick={onClose}>لغو تغییرات</Button>
            <Button bgColor='#335CFF' mr={3} type='submit' isLoading={isMutatingDevice}>
              اعمال تغییرات
            </Button >
          </ModalFooter >
        </ModalContent >
      </Modal >

    </TableContainer >
  )
}
