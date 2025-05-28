import { Card, CardBody, CardHeader, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import { GoDeviceCameraVideo } from 'react-icons/go';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { GrStorage } from "react-icons/gr";

const PieChart = () => {
  return (
    <Card variant={'outline'} w={'337px'} height={'389px'} borderRadius={'15px'}>
      <CardHeader as={HStack} justifyContent={'space-between'}>
        <HStack>
          <GrStorage fontSize={'20px'} />
          <Text textStyle={'titleText'} fontSize={'18px'} lineHeight={'38px'}>ذخیره سازی</Text>
        </HStack>
      </CardHeader>

      <CardBody></CardBody>
    </Card>
  )
}

export default PieChart
