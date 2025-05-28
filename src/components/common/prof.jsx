import { Avatar, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'

const Prof = () => {
  return (
    <HStack spacing={2} align="center" m={'12px'}>
      <Avatar name="John Doe" src="/profile.jpg" w={'40px'} h={'40px'} />
      <VStack align="start" spacing={0}>
        <Text textStyle={'titleText'} fontSize={'14px'}>دوربینو</Text>
        <Text textStyle={'subTitleText'} fontSize={'10px'}>
          مدیریت دوربین های مداربسته
        </Text>
      </VStack>
    </HStack>
  )
}

export default Prof
