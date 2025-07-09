import { Avatar, Box, Button, Divider, HStack, Input, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import MenuList from '../../components/common/menuList'
import { RxDashboard } from 'react-icons/rx'
import { IoPlayOutline } from 'react-icons/io5'
import { PiWallThin } from 'react-icons/pi'
import { BsCameraVideo, BsPin, BsRecord2 } from 'react-icons/bs'
import { CiCalendarDate, CiLocationOn, CiSettings } from 'react-icons/ci'
import { IoPersonOutline } from "react-icons/io5";
import { HiOutlinePencil } from "react-icons/hi2";
import { useSearchParams } from 'react-router-dom'

const list = [
  {
    title: 'منو تنظیمات',
    list: [
      { icon: IoPersonOutline, label: 'تنظیمات پروفایل', link: '/settings?type=1', query: 1 },
      { icon: HiOutlinePencil, label: 'تغییر رمز عبور', link: '/settings?type=2', query: 2 },
    ]
  },
]

const Index = () => {

  const [searchParams] = useSearchParams();

  const type = searchParams.get('type');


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

        <VStack w={'100%'} alignItems={'start'}>
          <HStack gap={'20px'} alignItems={'flex-start'}>
            <Avatar h={'64px'} w={'64px'} />
            <VStack w={'100%'} alignItems={'start'}>
              <Text>هادی موسوی</Text>
              <Text>musavi@gmail.com</Text>
              <Button variant={'outline'} colorScheme='gray' w={'68px'} height={'32px'}>آپلود</Button>
            </VStack>
          </HStack>
          <Divider my={'12px'} />
          {type == 1 ? <>
            <HStack w={'352px'}>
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
            <HStack w={'352px'}>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>نام کاربری</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                />
              </VStack>
            </HStack>
            <HStack w={'352px'}>
              <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>ایمیل</Text>
                <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                />
              </VStack>
            </HStack>
          </> :
            <>
             
              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمز عبور فعلی</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                  />
                </VStack>
              </HStack>
              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>رمز عبور جدید</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }}
                  />
                </VStack>
              </HStack>
              <HStack w={'352px'}>
                <VStack w={'100%'} alignItems={'start'} mt={'13px'}>
                  <Text fontWeight={'500'} fontSize={'10px'} color={'gray.900'}>تکرار رمز عبور جدید</Text>
                  <Input w={'100%'} style={{ boxShadow: '0px 2px 4px 0px #0A0D1414' }} type='password'
                  />
                </VStack>
              </HStack>
            </>}
          <HStack w={'352px'} mt={'20px'}>
            <Button variant={'outline'} colorScheme='gray' w={'100%'}>لغو تغییرات</Button>
            <Button colorScheme='blue' w={'100%'}>اعمال تغییرات</Button>
          </HStack>
        </VStack>
      </Box>
    </HStack>
  )
}

export default Index
