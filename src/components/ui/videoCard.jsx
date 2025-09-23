import React, { memo } from "react";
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
  HStack,
  IconButton,
  Image,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { IoIosArrowBack } from "react-icons/io";
import NoStream from "../common/noStream";
import toPersianDigits from "../common/PersianNumberConverter";
import { useStreamImage } from "../../contexts/StreamProvider";
import useHDStream from "../../hooks/useHDStream";
import { useNavigate } from "react-router-dom";
import { getConfig } from "../../config";

const VideoCard = ({
  deviceKey,
  name = "",
  streamType = { key: null, type: "sd" },
  setStreamType,
  hasFooter = false,
  hasHeader = true,
  height = "100%",
  mt = "32px",
  top = "12px",
  details,
  haveQuality = true,
  src = "",
  cloudKey = getConfig()?.cloudKey, 
}) => {
  const navigate = useNavigate();
  const image = useStreamImage(deviceKey);

  const isHD = streamType?.type === "hd";

  const { videoRef, status: hdStatus } = useHDStream({
    enabled: isHD,
    deviceKey,
    cloudKey,
    changeStatus: (d, s) => {
    },
  });

  const handleClickCamera = () => {
    navigate(`/cameras_details/${deviceKey}`);
  };

  const setStream = (type) => {
    setStreamType((prev) => {
      const exists = prev.find((s) => s.key === deviceKey);
      if (exists) {
        return prev.map((s) => (s.key === deviceKey ? { ...s, type } : s));
      } else {
        return [...prev, { key: deviceKey, type }];
      }
    });
  };

  return (
    <Card
      variant="outline"
      w="100%"
      border="1px"
      borderColor="gray.200"
      height={height}
      borderRadius="15px"
      mt={mt}
    >
      {hasHeader && (
        <CardHeader as={HStack} justifyContent="space-between">
          <HStack>
            <HiOutlineVideoCamera fontSize="20px" />
            <Text mx="10px">{name}</Text>
            {!src && (
              <Badge colorScheme="gray" borderRadius="26px" padding="5px">
                <HStack>
                  <Box h="5px" w="5px" borderRadius="50px" bgColor="red" />
                  <Text fontSize="14px" color="gray.900">
                    {isHD ? "HD_زنده" : "SD_زنده"}
                  </Text>
                </HStack>
              </Badge>
            )}
          </HStack>
          <HStack>
            <IconButton
              icon={<IoIosArrowBack />}
              colorScheme="gray"
              onClick={handleClickCamera}
              variant="ghost"
              _focus={{ outline: "none" }}
            />
          </HStack>
        </CardHeader>
      )}

      <CardBody padding={0}>
        {!src ? (
          <AspectRatio maxW="100%" ratio={4 / 3}>
            <Box width="100%" height="100%" bg="black" position="relative">
              {haveQuality && (
                <ButtonGroup
                  dir="ltr"
                  size="sm"
                  isAttached
                  position="absolute"
                  top={top}
                  left="3"
                  zIndex="1"
                  variant="outline"
                  borderRadius="28px"
                  colorScheme="gray"
                  p="1"
                >
                  <Button
                    bgColor={!isHD ? "white" : "gray"}
                    borderRadius="28px"
                    onClick={() => setStream("sd")}
                    _focus={{ outline: "none" }}
                  >
                    SD
                  </Button>
                  <Button
                    bgColor={isHD ? "white" : "gray"}
                    borderRadius="28px"
                    onClick={() => setStream("hd")}
                    _focus={{ outline: "none" }}
                  >
                    HD
                  </Button>
                </ButtonGroup>
              )}

              {isHD ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  controls
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : image ? (
                <Image
                  width="100%"
                  src={`data:image/jpeg;base64,${image}`}
                  alt="پخش زنده"
                />
              ) : (
                <Center height="100%">
                  <Spinner size="xl" />
                </Center>
              )}
            </Box>
          </AspectRatio>
        ) : (
          <Box width="100%" height="100%">
            <video src={src} height="100%" width="100%" controls />
          </Box>
        )}
      </CardBody>

      {hasFooter && (
        <CardFooter as={VStack} w="100%" alignItems="start">
          <Text color="gray.600" fontWeight="400" fontSize="14px">
            {toPersianDigits(details?.time)}
          </Text>
          <Text color="gray.500" fontWeight="400" fontSize="12px">
            {details?.timestamp}_{name}
          </Text>
        </CardFooter>
      )}
    </Card>
  );
};

export default memo(
  VideoCard,
  (prev, next) =>
    prev.deviceKey === next.deviceKey && prev.streamType?.type === next.streamType?.type
);
