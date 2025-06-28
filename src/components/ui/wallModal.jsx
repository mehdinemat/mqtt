import { Badge, Button, Checkbox, FormControl, FormLabel, Grid, GridItem, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Switch, Tab, TabList, TabPanel, TabPanels, Tabs, Text, useToast, VStack } from '@chakra-ui/react'
import React from 'react'
import MultiSelectComboBox from '../common/MultiSelectCombobox'
import useSWR from 'swr'
import { Controller, useForm } from 'react-hook-form'
import useSWRMutation from 'swr/mutation'
import axios from 'axios'
import { baseUrl } from '../../lib/api'
const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTA5MTcwOTgsIm9yaWdfaWF0IjoxNzUwODMwNjk4LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.IWSMjiC07QObw0-0fuL6iqXt5zIiiNuSTnGd79GSYsU` }
  })
}

const WallModal = ({ onOpen, onClose, isOpen, handleSubmit, control, registerWall }) => {

  const toast = useToast()


  const { data: dataDevice, isLoading: isLsoadingDevice } = useSWR(`devices`)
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

  const onSubmitWall = (e) => {
    console.log('test')
    triggerDevice(e)
  }

  const options = [
    { label: 'منطقه ونک', value: 22 },
    { label: 'منطقه تهرانپارس', value: 33 },
    { label: 'منطقه آزادی', value: 44 },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={'4xl'}>
      <ModalOverlay />
      <ModalContent as={'form'} onSubmit={handleSubmit(onSubmitWall)}>
        <ModalHeader>ویرایش دیوار ویدئویی</ModalHeader>
        <ModalBody >

          <Tabs>
            <TabList>
              <Tab>اطلاعات</Tab>
              <Tab>دوربین ها</Tab>
              <Tab>مجوز ها</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <Grid templateColumns='repeat(2, 1fr)' gap={6}>
                  <GridItem>
                    <VStack w={'100%'} alignItems={'start'} fontSize={'16px'} color={'gray.900'}>
                      <Text>اطلاعات دیوار ویدیویی</Text>
                      <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                        <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام</Text>
                        <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                          {...registerWall('name', { required: true })}
                        />
                      </VStack>
                      <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                        <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>توضیحات</Text>
                        <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                          {...registerWall('description')} />
                      </VStack>
                      <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                        <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>کد عبور</Text>
                        <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerWall('pass_code')} />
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
                              دیوار ویدیویی (فعال/غیرفعال)
                            </FormLabel>
                          </FormControl>
                        </HStack>
                        <Text color={'gray.600'} fontSize={'10px'} fontWeight={'400'}>می توانید به طور موقت یک دیوار ویدیویی را بدون حذف آن غیرفعال کنید</Text>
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
                              نمایش فیلتر
                            </FormLabel>
                          </FormControl>
                        </HStack>
                        <Text color={'gray.600'} fontSize={'10px'} fontWeight={'400'}>نمایش یا پنهان کردن فیلتر در بالای ویدئووال</Text>
                      </VStack>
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
                      <VStack alignItems={'start'} justifyContent={'end'} mt={'10px'}>
                        <HStack mt={'8px'}>
                          {/* <IconButton icon={}/> */}
                          <Text fontSize={'14px'}>دسترسی منطقه</Text>
                        </HStack>
                        <Button variant={'outline'} colorScheme='gray' size={'sm'}>منطقه 1</Button>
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
                  <Text color={'gray.600'} fontSize={'14px'} fontWeight={'500'}>گروه‌ها، منطقه ‌ها یا دوربین‌های جداگانه‌ای را انتخاب کنید که از طریق این دیوار ویدیویی قابل دسترسی باشد:</Text>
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
                </Grid>
              </TabPanel>
              <TabPanel>
                <Grid templateColumns='repeat(2, 1fr)' gap={6} mt={'32px'}>
                  <GridItem>
                    <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                      <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نمای زنده</Text>
                      <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                    </VStack>
                    <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                      <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>Pan/Tilt - Zoom</Text>
                      <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                    </VStack>
                    <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                      <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>ورودی/خروجی</Text>
                      <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} />
                    </VStack>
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
                    <Text>این ویدئووال دارای مجوزهای زیر خواهد بود:</Text>
                    <VStack gap={4} mt={'20px'} w={'100%'} alignItems={'start'}>
                      <Badge colorScheme='gray'>این ویدئووال دارای hhdkka</Badge>
                      <Badge colorScheme='gray'>این ویدئووال دارای hhdkka</Badge>
                      <Badge colorScheme='gray'>این ویدئووال دارای hhdkka</Badge>
                    </VStack>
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
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default WallModal
