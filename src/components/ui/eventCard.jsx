import React from 'react'
import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Card,
  CardHeader,
  HStack,
  Text,
  CardBody,
  Divider,
} from '@chakra-ui/react'
import { GoDeviceCameraVideo } from "react-icons/go";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { HiOutlineBellAlert } from "react-icons/hi2";
import EventList from '../ui/eventList'
const EventCard = () => {
  return (
    <Card variant={'outline'} minHeight={'346px'} borderRadius={'15px'}>
      <CardHeader as={HStack} w={'100%'} justifyContent={'space-between'}>
        <HStack>
          <HiOutlineBellAlert fontSize={'20px'} />
          <Text textStyle={'titleText'} fontSize={'18px'} lineHeight={'38px'}>رویدادهای اخیر</Text>
        </HStack>
        <MdOutlineKeyboardArrowLeft fontSize={'20px'} />
      </CardHeader>
      <Divider />
      <CardBody>
        <EventList title={'دوربین ۲ . منطقه صادقیه'} subtitle={'تصویر سوژه موردنظر توسط این دوربین ثبت گردید.  '} date={'۲۵ اردیبهشت_۱۰:۳۰'} />
        <EventList title={'دوربین ۲ . منطقه صادقیه'} subtitle={'تصویر سوژه موردنظر توسط این دوربین ثبت گردید.  '} date={'۲۵ اردیبهشت_۱۰:۳۰'} />
        <EventList title={'دوربین ۲ . منطقه صادقیه'} subtitle={'تصویر سوژه موردنظر توسط این دوربین ثبت گردید.  '} date={'۲۵ اردیبهشت_۱۰:۳۰'} />
      </CardBody>
    </Card>
  )
}

export default EventCard
