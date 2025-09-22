import { Avatar, Box, Button, Center, Checkbox, Divider, HStack, Input, Text, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { IoPersonOutline } from "react-icons/io5";
import useSWRMutation from "swr/mutation";
import axios from 'axios'
import { baseUrl } from "../lib/api";
import { useForm } from 'react-hook-form';
import { getConfig } from '../config';



const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg)
}

const Login = () => {

  console.log(getConfig()?.CDN_BASE_URL)
  const { trigger: triggerLogin, isLoading: isLoadingLogin, data } = useSWRMutation('login', postRequest)

  const { register: registerLogin, setValue: setValueLogin, getValues: getValuesLogin, control, handleSubmit } = useForm()

  const handleSubmitLogin = (e) => {
    triggerLogin(e)
  }

  useEffect(() => {
    if (data?.data?.data?.token) {
      localStorage.setItem('token', data?.data?.data?.token)
      window.location.href = '/'
    }
  }, [data])

  return (
    <Center height={'100vh'}>
      <Box as={'form'} height={'534px'} w={'416px'} border={'1px'} borderColor={'gray.200'} padding={'32px'} borderRadius={'15px'} onSubmit={handleSubmit(handleSubmitLogin)}>
        <Box
          w="92px"
          h="92px"
          bg="linear-gradient(180deg, #F3F3F3 0%, #FFFFFF 100%)"
          p="2px"
          borderRadius="full"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Avatar
            w="64px"
            h="64px"
            border="1px solid #EBEBEB"
            bg={'white'}
            icon={<IoPersonOutline color='#5C5C5C' fontSize={'25px'} />}
            boxShadow="0px 1px 2px 0px #0A0D1414"

          />
        </Box>
        <Text fontSize={'24px'} fontWeight={'500'} lineHeight={'38px'}>وارد حساب کاربری خود شوید</Text>
        <Text fontSize={'16px'} fontWeight={'500'} lineHeight={'38px'} color={'gray.600'}>برای ورود، اطلاعات خود را وارد کنید</Text>
        <Divider />
        <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
          <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام کاربری یا ایمیل</Text>
          <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} borderRadius={'10px'}
            {...registerLogin("username")}

          />
        </VStack>
        <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
          <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمز عبور</Text>
          <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} borderRadius={'10px'}
            {...registerLogin("password")}
            type='password'
          />
        </VStack>
        <HStack w={'100%'} alignItems={'start'} mt={'28px'} justifyContent={'space-between'}>
          <HStack>
            <Checkbox />
            <Text fontSize={'12px'} fontWeight={'400'}>اطلاعات من را در سیستم نگه دارید</Text>
          </HStack>
          <Text fontSize={'12px'} fontWeight={'400'} color={'gray.600'}>فراموشی رمز؟</Text>
        </HStack>
        <Button colorScheme='blue' w={'100%'} mt={'8px'} type='submit'>وارد شوید</Button>
      </Box>
    </Center>
  )
}

export default Login
