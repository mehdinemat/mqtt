import { Avatar, Box, Button, Divider, HStack, Input, Text, useToast, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import MenuList from '../../components/common/menuList'
import { RxDashboard } from 'react-icons/rx'
import { IoPlayOutline } from 'react-icons/io5'
import { PiWallThin } from 'react-icons/pi'
import { BsCameraVideo, BsPin, BsRecord2 } from 'react-icons/bs'
import { CiCalendarDate, CiLocationOn, CiSettings } from 'react-icons/ci'
import { IoPersonOutline } from "react-icons/io5";
import { HiOutlinePencil } from "react-icons/hi2";
import { useSearchParams } from 'react-router-dom'
import useSWR from 'swr'
import { useForm } from 'react-hook-form'
import useSWRMutation from 'swr/mutation'
import axios from 'axios'
import { baseUrl } from '../../lib/api'

const list = [
  {
    title: 'منو تنظیمات',
    list: [
      { icon: IoPersonOutline, label: 'تنظیمات پروفایل', link: '/settings?type=1', query: 1 },
      { icon: HiOutlinePencil, label: 'تغییر رمز عبور', link: '/settings?type=2', query: 2 },
    ]
  },
]

const putRequest = (url, { arg }) => {
  return axios.put(baseUrl + url, arg, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
}

const Index = () => {

  const toast = useToast()

  const { data: dataProfile, isLoading: isLoadingProfile } = useSWR('/user/profile')
  const { trigger: triggerProfile, isMutating: isMutatingProfile } = useSWRMutation('user/profile', putRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })

  const { trigger: triggerUpdatePassword, isMutating: isMutatingUpdatePassword } = useSWRMutation('user/credentials', putRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }, onError: (error) => {
      console.log(error?.response?.data?.data)
      toast({
        description: error?.response?.data?.data,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    }
  })

  const { register: registerProfile, handleSubmit, setValue: setValueProfile } = useForm()
  const { register: registerPassword, handleSubmit: handleSubmitPassword, setValue: setValuePassword } = useForm()

  const [searchParams] = useSearchParams();

  const type = searchParams.get('type') || 1;

  useEffect(() => {
    console.log(dataProfile?.user)
    setValueProfile('firstname', dataProfile?.user?.firstname)
    setValueProfile('lastname', dataProfile?.user?.lastname)
    setValueProfile('username', dataProfile?.user?.username)
    setValueProfile('email', dataProfile?.user?.email)

  }, [dataProfile])

  const handleUserProfile = (e) => {
    triggerProfile(e)
  }

  const handlePassword = (e) => {
    triggerUpdatePassword(e)
  }

  return (
    <HStack gap={'118px'}>
      <Box
        w="272px"
        h="min-content"
        pos="fixed"
        right="300px"
        top="140px"
        bg="white"
        border="1px solid"
        borderColor="gray.200"
        borderRadius={'5px'}
        p={4}
        overflowY="auto"
      >

        {
          list.map((item) => (
            <MenuList item={item} />
          ))
        }

      </Box>
      <Box
        w="min-content"
        h="min-content"
        pos="fixed"
        right="680px"
        top="140px"
        bg="white"
        // border="1px solid"
        borderColor="gray.200"
        borderRadius={'5px'}
        p={4}
        overflowY="auto"
      >

        <VStack w={'100%'} alignItems={'start'} >
          <HStack gap={'20px'} alignItems={'flex-start'}>
            <Avatar h={'64px'} w={'64px'} />
            <VStack w={'100%'} alignItems={'start'}>
              <Text>{dataProfile?.user?.username}</Text>
              <Text>{dataProfile?.user?.email}</Text>
              <Button variant={'outline'} colorScheme='gray' w={'68px'} height={'32px'}>آپلود</Button>
            </VStack>
          </HStack>
          <Divider my={'12px'} />
          {type == 1 ? <VStack as={'form'} onSubmit={handleSubmit(handleUserProfile)}>
            <HStack w={'352px'}>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerProfile('firstname')}
                />
              </VStack>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام خانوادگی</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerProfile('lastname')}
                />
              </VStack>
            </HStack>
            <HStack w={'352px'}>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام کاربری</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerProfile('username')}
                />
              </VStack>
            </HStack>
            <HStack w={'352px'}>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>ایمیل</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerProfile('email')}
                />
              </VStack>
            </HStack>
            <HStack w={'352px'} mt={'20px'}>
              <Button variant={'outline'} colorScheme='gray' w={'100%'}>لغو تغییرات</Button>
              <Button colorScheme='blue' w={'100%'} type='submit'>اعمال تغییرات</Button>
            </HStack>
          </VStack> :
            <VStack as={'form'} onSubmit={handleSubmitPassword(handlePassword)}>

              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمز عبور فعلی</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerPassword('currentPassword')}
                  />
                </VStack>
              </HStack>
              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمز عبور جدید</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerPassword('newPassword')}
                  />
                </VStack>
              </HStack>
              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>تکرار رمز عبور جدید</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} {...registerPassword('newPasswordRepeat')} type='password'
                  />
                </VStack>
              </HStack>
              <HStack w={'352px'} mt={'20px'}>
                <Button variant={'outline'} colorScheme='gray' w={'100%'}>لغو تغییرات</Button>
                <Button colorScheme='blue' w={'100%'} type='submit'>اعمال تغییرات</Button>
              </HStack>
            </VStack>}

        </VStack>
      </Box>
    </HStack>
  )
}

export default Index
