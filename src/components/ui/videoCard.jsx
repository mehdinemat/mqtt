import {
  Badge,
  Box,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { IoIosArrowBack } from "react-icons/io";
import useHDStream from "../../hooks/useHDStream";
import { useSDStream } from "../../hooks/useSDStream";
import VideoLiveLeftSidebar from "../common/videoLiveLeftSidebar";

const VideoCard = ({
  stream = true,
  hasFooter = false,
  height = "100%",
  mt = "32px",
}) => {
  const { videoRef, status: statusHD } = useHDStream({
    deviceKey: "QekKBQUbBIWVagiCElxwpWYMpBGASo",
    cloudKey: "AKIAxxxxxxG5Q",
    changeStatus: console.log,
    encrypted: false,
    profile: null,
  });
  const { image, status: statusSD } = useSDStream({
    deviceKey: "QekKBQUbBIWVagiCElxwpWYMpBGASo",
    cloudKey: "AKIAxxxxxxG5Q",
    changeStatus: console.log,
    encrypted: false,
    profile: null,
  });

  const { onClose, onOpen, isOpen } = useDisclosure();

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
      <CardHeader as={HStack} justifyContent={"space-between"}>
        <HStack>
          <HiOutlineVideoCamera fontSize={"20px"} />
          <Text mx={"10px"}>دوربین ۲۳</Text>
          <Badge colorScheme="gray" borderRadius={"26px"} padding={"5px"}>
            <HStack>
              <Box h={"5px"} w={"5px"} borderRadius={"50px"} bgColor={"red"} />
              <Text fontSize={"14px"} color={"gray.900"}>
                زنده_SD
              </Text>
            </HStack>
          </Badge>
        </HStack>
        <HStack>
          <IconButton icon={<IoIosArrowBack />} colorScheme="gray" />
        </HStack>
      </CardHeader>
      <CardBody padding={0}>
        {/* <video ref={videoRef} autoPlay playsInline controls muted /> */}
        {image ? <img src={`data:image/jpeg;base64,${image}`} alt="Live Stream" /> : <p>No image yet</p>}

        {/* {stream ? <HLSPlayer src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" footer={hasFooter} onClose={onClose} onOpen={onOpen} isOpen={isOpen} /> : <NoStream />} */}
      </CardBody>
      {hasFooter && (
        <CardFooter as={VStack} w={"100%"} alignItems={"start"}>
          <Text color={"gray.600"} fontWeight={"400"} fontSize={"14px"}>
            ۲۳:۵۵:۴۴ – ۲۳:۵۳:۴۴
          </Text>
          <Text color={"gray.500"} fontWeight={"400"} fontSize={"12px"}>
            ۸ فروردین_ دوربین ۲۳_ منطقه ونک
          </Text>
        </CardFooter>
      )}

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
    </Card>
  );
};

export default VideoCard;
