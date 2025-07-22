import React from 'react'
import { Box, Flex, HStack, Icon, Stack, Text, VStack } from "@chakra-ui/react";
import { MdDateRange } from "react-icons/md";
import { IoCheckmarkDone } from 'react-icons/io5';

const EventList = ({ title, subtitle, date }) => {
  return (
    <Flex
      align="center"
      justify="space-between"
      borderBottom={'1px'}
      borderBottomColor={'gray.200'}
      pb={4}
      mb={3}
      bg="white"
    >
      {/* Start: Green Circle with Check Icon */}
      <Box
        boxSize="40px"
        bg="green.400"
        borderRadius="full"
        display="flex"
        alignItems="center"
        justifyContent="center"
        color="white"
        height={'18px'}
        width={'18px'}
      >
        <IoCheckmarkDone />
      </Box>

      {/* Middle: Title and Subtitle */}
      <VStack align="start" spacing={0} flex="1">
        <Text fontWeight="bold">{title}</Text>
        <Text fontSize="sm" color="gray.500">
          {subtitle}
        </Text>
        <HStack alignItems={'end'} justifyContent={'end'} w={'100%'}>
          <Icon as={MdDateRange} color="gray.500" mr={1} />
          <Text fontSize="sm" color="gray.600">
            {date}
          </Text>
        </HStack>
      </VStack>

      {/* End: Date with Icon */}
    </Flex>
  )
}

export default EventList
