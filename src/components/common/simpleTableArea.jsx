import { Button, FormControl, Grid, GridItem, HStack, IconButton, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Spinner, Tab, Table, TableContainer, TabList, TabPanel, TabPanels, Tabs, Tbody, Td, Text, Th, Thead, Tooltip, Tr, useDisclosure, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { IoIosArrowBack, IoIosCheckmarkCircle } from 'react-icons/io'
import { IoAdd, IoEyeOutline } from 'react-icons/io5'
import { PiTrashSimpleLight } from 'react-icons/pi'
import { IoRemoveCircleSharp } from "react-icons/io5";
import { Controller, useForm } from 'react-hook-form'
import MultiSelectComboBox from './MultiSelectCombobox'
import useSWR from 'swr'
import { useNavigate } from 'react-router-dom'

const options = [
  { label: 'منطقه ونک', value: 22 },
  { label: 'منطقه تهرانپارس', value: 33 },
  { label: 'منطقه آزادی', value: 44 },
];

const SimpleTableArea = ({ header, data }) => {

  const navigate = useNavigate()

  const { onOpen, isOpen, onClose } = useDisclosure()

  const { data: dataDevice, isLoading: isLsoadingDevice } = useSWR(`devices`)


  const { register: registerWall, setValue: setValueWall, getValues: getValuesWall, control, handleSubmit } = useForm()

  const handleEditCamera = () => {
    console.log(data?.[0]?.devices)
    setValueWall('name', data?.[0]?.name)
    setValueWall('description', data?.[0]?.description)
    setValueWall('address', data?.[0]?.address?.description)
    onOpen()
  }

  const handleClickCamera = (id) => {
    navigate(`/area/${id}`)
  }

  useEffect(() => {
    console.log(dataDevice?.filter((item) => (data?.[0]?.devices?.includes(item?.key)))?.[0]?.analytics?.[0]?.cameraname, dataDevice)
  }, [dataDevice])

  return (
    <TableContainer>
      <HStack w={'100%'} justifyContent={'end'}>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} onClick={handleEditCamera}>اضافه کردن منطقه</Button>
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
                <Td>{item?.name}</Td>
                <Td>{item?.address?.city} {item?.address?.country}</Td>
                <Td>{item?.role}</Td>
                <Td><HStack gap={0}>

                  <Tooltip label="ویرایش">
                    <IconButton icon={<FiEdit2 fontSize={'15px'} cursor={'pointer'} />} colorScheme="gray" variant={'ghost'} onClick={e => handleEditCamera()} />

                  </Tooltip>
                  <Tooltip label='حذف'>
                    {
                      <IconButton icon={<PiTrashSimpleLight fontSize={'15px'} cursor={'pointer'} />} colorScheme="gray" variant={'ghost'} />
                    }
                  </Tooltip>
                  <HStack>
                    <IconButton icon={<IoIosArrowBack />} colorScheme="gray" onClick={e => handleClickCamera(item?.id)} variant={'ghost'} />
                  </HStack>
                </HStack></Td>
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
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} {...registerWall('name')} />
                        </FormControl>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            توضیحات
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} {...registerWall('description')} />
                        </FormControl>
                        <FormControl mt={'8px'}>
                          <Text fontSize={"12px"} color={"gray.600"}>
                            آدرس
                          </Text>
                          <Input placeholder="" _placeholder={{ fontSize: "xs" }} mt={'7px'} {...registerWall('address')} />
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
                            {
                              dataDevice?.filter((item) => (data?.[0]?.devices?.includes(item?.key)))?.map((cam) => (
                                <Button variant={'outline'} colorScheme='gray' size={'sm'}>{cam?.analytics?.[0]?.cameraname}</Button>
                              ))
                            }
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
  )
}

export default SimpleTableArea
