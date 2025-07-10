import { Badge, Box, Button, Card, CardBody, CardFooter, CardHeader, Grid, GridItem, HStack, IconButton, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text, useDisclosure, VStack } from '@chakra-ui/react'
import React from 'react'
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { IoArrowBack } from 'react-icons/io5';
import { IoIosArrowBack } from "react-icons/io";
import HLSPlayer from '../HLSPlayer';
import NoStream from '../common/noStream'
import VideoLiveLeftSidebar from '../common/videoLiveLeftSidebar'
import useWebRTCStream from '../../hooks/useWebRtc';


const VideoCard = ({ stream = true, hasFooter = false, height = '100%', mt = '32px' }) => {

  const { videoRef, status } = useWebRTCStream({
    deviceKey: "QekKBQUbBIWVagiCElxwpWYMpBGASo",
    cloudKey: 'AKIAxxxxxxG5Q',
    changeStatus: (newStatus) => console.log(newStatus),
    encrypted: false,
    profile: null
  });

  const { onClose, onOpen, isOpen } = useDisclosure()

  return (
    <Card variant={'outline'} w={'100%'} border={'1px'} borderColor={'gray.200'} height={height} borderRadius={'15px'} mt={mt} >
      <CardHeader as={HStack} justifyContent={'space-between'}>
        <HStack>
          <HiOutlineVideoCamera fontSize={'20px'} />
          <Text mx={'10px'}>دوربین ۲۳</Text>
          <Badge colorScheme='gray' borderRadius={'26px'} padding={'5px'}>
            <HStack>
              <Box h={'5px'} w={'5px'} borderRadius={'50px'} bgColor={'red'} />
              <Text fontSize={'14px'} color={'gray.900'}>زنده_SD</Text>
            </HStack>
          </Badge>
        </HStack>
        <HStack>
          <IconButton icon={<IoIosArrowBack />} colorScheme='gray' />
        </HStack>
      </CardHeader>
      <CardBody padding={0}>
        <video ref={videoRef} autoPlay playsInline controls muted />

        {/* {stream ? <HLSPlayer src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" footer={hasFooter} onClose={onClose} onOpen={onOpen} isOpen={isOpen} /> : <NoStream />} */}
      </CardBody>
      {hasFooter && <CardFooter as={VStack} w={'100%'} alignItems={'start'}>
        <Text color={'gray.600'} fontWeight={'400'} fontSize={'14px'}>۲۳:۵۵:۴۴ – ۲۳:۵۳:۴۴</Text>
        <Text color={'gray.500'} fontWeight={'400'} fontSize={'12px'}>۸ فروردین_ دوربین ۲۳_ منطقه ونک</Text>
      </CardFooter>}

      <Modal isOpen={isOpen} onClose={onClose} size={'6xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>پخش ویدیو_ دوربین ۲۳</ModalHeader>
          <ModalBody>
            <Grid templateColumns='repeat(7, 1fr)' gap={6}>
              <GridItem colSpan={5}>
                {/* <HLSPlayer src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" footer={hasFooter} onClose={onClose} onOpen={onOpen} isOpen={isOpen} /> */}
              </GridItem>
              <GridItem colSpan={2}>
                <VideoLiveLeftSidebar />
              </GridItem>
            </Grid>
          </ModalBody>
        </ModalContent>
      </Modal>

    </Card>
  )
}

export default VideoCard
