import { Box, Divider, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import { IoTime } from 'react-icons/io5'

const VideoLiveLeftSidebar = () => {
  return (
    <Box w={'100%'} height={'100%'} border={'1px'} borderColor={'gray.200'} padding={'17px'} borderRadius={'12px'}>
      <HStack>
        <IoTime />
        <Text>زمان پخش</Text>
      </HStack>
      <Divider my={'18px'} />
      <VStack w={'100%'} alignItems={'start'}>
        <HStack cursor={'pointer'} w={'100%'} _hover={{bgColor:'gray.50'}} height={'36px'} py={'12px'}>
          <IoTime />
          <Text>۲۳:۵۶:۱۴</Text>
        </HStack>
      </VStack>
    </Box>
  )
}

export default VideoLiveLeftSidebar
