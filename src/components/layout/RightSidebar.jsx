// src/components/layout/RightSidebar.jsx
import { Box, Avatar, Text, VStack, Divider, List, ListItem, ListIcon } from '@chakra-ui/react'
import { MdHome, MdInfo, MdSettings } from 'react-icons/md'
import Prof from '../common/prof'
import MenuList from '../common/menuList'
import { RxDashboard } from "react-icons/rx";
import { IoPlayOutline } from "react-icons/io5";
import { PiWallThin } from "react-icons/pi";
import { BsRecord2 } from "react-icons/bs";
import { CiCalendarDate } from "react-icons/ci";
import { GrStorage } from "react-icons/gr";
import { IoEyeOutline } from "react-icons/io5";
import { BsCameraVideo } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { BsPin } from "react-icons/bs";
import { CiSettings } from "react-icons/ci";

const list = [
  {
    title: 'نظارت',
    list: [
      { icon: RxDashboard, label: 'داشبورد', link: '/' },
      { icon: IoPlayOutline, label: 'پخش زنده', link: '/live' },
      { icon: PiWallThin, label: 'دیوار ویدیویی', link: '/wall' },
      { icon: BsRecord2, label: 'ضبط ها', link: '/records' },
      { icon: CiCalendarDate, label: 'آخرین رویداد ها', link: '/events' },
    ]
  },
  {
    title: 'مدیریت',
    list: [
      { icon: BsCameraVideo, label: 'دوربین ها' , link:'/cameras' },
      { icon: CiLocationOn, label: 'منطقه ها', link: '/area' },
      { icon: BsPin, label: 'گروه ها', link: '/groups' },
      { icon: BsPin, label: 'حساب ها', link: '/accounts' },
      { icon: CiSettings, label: 'تنظیمات', link: '/settings?type=1' }
    ]
  },
]


const RightSidebar = () => {
  return (
    <Box
      w="272px"
      h="100vh"
      pos="fixed"
      right="0"
      top="0"
      bg="white"
      borderLeft="1px solid"
      borderColor="gray.200"
      p={4}
      overflowY="auto"
    >

      <Prof />

      <Divider my={2} />
      {
        list.map((item) => (
          <MenuList item={item} />
        ))
      }

    </Box>
  )
}

export default RightSidebar
