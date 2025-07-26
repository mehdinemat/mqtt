import {
  AspectRatio,
  Badge,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Center,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { IoIosArrowBack } from "react-icons/io";
import useHDStream from "../../hooks/useHDStream";
import { useSDStream } from "../../hooks/useSDStream";
import VideoLiveLeftSidebar from "../common/videoLiveLeftSidebar";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NoStream from "../common/noStream";
import toPersianDigits from "../common/PersianNumberConverter";

const VideoCard = ({
  deviceKey = '',
  stream = true,
  hasFooter = false,
  hasHeader = true,
  height = "100%",
  mt = "32px",
  top = '80px',
  name = '', src = '', details, streamType, setStreamType, haveQuality = true, loading = false
}) => {

  const navigate = useNavigate()


  const { videoRef, status: statusHD } = useHDStream({
    deviceKey: deviceKey,
    cloudKey: "AKIAxxxxxxG5Q",
    changeStatus: console.log,
    encrypted: false,
    profile: null,
  });

  const { image, status: statusSD } = useSDStream({
    deviceKey: deviceKey,
    cloudKey: "AKIAxxxxxxG5Q",
    changeStatus: console.log,
    encrypted: false,
    profile: null,
  });


  const { onClose, onOpen, isOpen } = useDisclosure();

  const handleClickCamera = (url) => {
    navigate(`/cameras_details/${url}`)
  }



  return (
    <Card
      variant={"outline"}
      w={"100%"}
      border={"1px"}
      borderColor={"gray.200"}
      height={height}
      borderRadius={"15px"}
      mt={mt}
    >
      {hasHeader && <CardHeader as={HStack} justifyContent={"space-between"}>
        <HStack>
          <HiOutlineVideoCamera fontSize={"20px"} />
          <Text mx={"10px"}>{name}</Text>
          {!src && <Badge colorScheme="gray" borderRadius={"26px"} padding={"5px"}>
            <HStack>
              <Box h={"5px"} w={"5px"} borderRadius={"50px"} bgColor={"red"} />
              <Text fontSize={"14px"} color={"gray.900"}>
                {streamType?.type == 'sd' ? 'SD_زنده' : 'HD_زنده'}
              </Text>
            </HStack>
          </Badge>}
        </HStack>
        <HStack>
          <IconButton icon={<IoIosArrowBack />} colorScheme="gray" onClick={e => handleClickCamera(deviceKey)} variant={'ghost'} _focus={{ outline: 'none' }} />
        </HStack>
      </CardHeader>}
      <CardBody padding={0}>
        {!src ? <AspectRatio maxW='100%' ratio={4 / 3} >
          <Box width={'100%'} height={'100%'} bg={'black'}>
            {

            }
            {(((streamType?.type == 'sd' && image) || (streamType?.type == 'hd')) && haveQuality) && < ButtonGroup
              dir="ltr"
              size="sm"
              isAttached
              position="absolute"
              top={top}
              left="3"
              zIndex="1"
              variant="outline"
              borderRadius={'28px'}
              colorScheme="gray"
              p="1"
            >
              <Button bgColor={streamType?.type == 'sd' ? 'white' : 'gray'} borderRadius={'28px'} onClick={() => {
                setStreamType((prev) => {
                  const exists = prev.find((s) => s.key === deviceKey);
                  if (exists) {
                    return prev.map((s) =>
                      s.key === deviceKey ? { ...s, type: 'sd' } : s
                    );
                  } else {
                    return [...prev, { type: 'sd', key: deviceKey }];
                  }
                });
              }} _focus={{ outline: 'none' }}>SD</Button>
              <Button bgColor={streamType?.type == 'hd' ? 'white' : 'gray'} borderRadius={'28px'} onClick={() => {
                setStreamType((prev) => {
                  const exists = prev.find((s) => s.key === deviceKey);
                  if (exists) {
                    return prev.map((s) =>
                      s.key === deviceKey ? { ...s, type: 'hd' } : s
                    );
                  } else {
                    return [...prev, { type: 'hd', key: deviceKey }];
                  }
                });
              }} _focus={{ outline: 'none' }}>HD</Button>
            </ButtonGroup>}
            {streamType?.type === 'hd' && (
              <video
                key="hd-video"
                ref={videoRef}
                autoPlay
                playsInline
                muted
                controls
                width="100%"
                onCanPlay={() => videoRef.current?.play().catch(console.warn)}
              />
            )}
            {streamType?.type == 'sd' && (image ? <Image width={'100%'} src={`data:image/jpeg;base64,${image}`} alt="پخش زنده" /> : loading ? <Center height={'100%'}><Spinner width={'80px'} height={'80px'} /></Center> : <NoStream />)}
          </Box>
        </AspectRatio>
          :
          <Box width={'100%'} height={'100%'}>
            <video src={src} height={'100%'} width={'100%'} controls />
          </Box>
        }
        {/* <Box position={'relative'}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted // optional: helpful for auto-play policies
            style={{ width: "100%", maxWidth: "640px" }}
          />
          <ButtonGroup
            dir="ltr"
            size="sm"
            isAttached
            position="absolute"
            top="3"
            left="3"
            zIndex="1"
            variant="outline"
            borderRadius={'28px'}
            colorScheme="gray"
            p="1"
          >
            <Button bgColor={'white'} borderRadius={'28px'}>SD</Button>
            <Button bgColor={'gray'} borderRadius={'28px'}>HD</Button>
          </ButtonGroup>
        </Box> */}
        {/* {stream ? <HLSPlayer src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" footer={hasFooter} onClose={onClose} onOpen={onOpen} isOpen={isOpen} /> : <NoStream />} */}
      </CardBody>
      {
        hasFooter && (
          <CardFooter as={VStack} w={"100%"} alignItems={"start"}>
            <Text color={"gray.600"} fontWeight={"400"} fontSize={"14px"}>
              {toPersianDigits(details?.time)}
            </Text>
            <Text color={"gray.500"} fontWeight={"400"} fontSize={"12px"}>
              {details?.timestamp}_{name}
            </Text>
          </CardFooter>
        )
      }

      <Modal isOpen={isOpen} onClose={onClose} size={"6xl"}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>پخش ویدیو_ دوربین ۲۳</ModalHeader>
          <ModalBody>
            <Grid templateColumns="repeat(7, 1fr)" gap={6}>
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
    </Card >
  );
};

export default VideoCard;
