// components/HLSPlayer.js

import { Box, Button, ButtonGroup } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import Hls from "hls.js";

const HLSPlayer = ({ src, autoPlay = true, controls = true, footer = false, isOpen, onClose, onOpen }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);

      return () => {
        hls.destroy();
      };
    } else {
      console.error("HLS is not supported in this browser.");
    }
  }, [src]);

  return (
    <Box position="relative" width="100%" height="100%" onClick={onOpen}>
      <Box
        as="video"
        ref={videoRef}
        width="100%"
        height="100%"
        objectFit="cover"
        controls={controls}
        autoPlay={autoPlay}
        borderBottomLeftRadius={footer ? 'none' : '15px'}
        borderBottomRightRadius={footer ? 'none' : '15px'}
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
    </Box>
  );
};

export default HLSPlayer;
