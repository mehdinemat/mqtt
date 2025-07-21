import React, { useEffect, useRef, useState } from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Box, Button, Center, Flex, Grid, Spinner, Text, VStack } from '@chakra-ui/react'
import useSWR from 'swr'
import axios from 'axios'
import { baseUrl } from '../../lib/api'
import useSWRMutation from 'swr/mutation'
import toPersianDigits from '../../components/common/PersianNumberConverter'

const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })

}

const Index = () => {

  const getDefaultGregorianDate = () => {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = today.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const [date, setDate] = useState(getDefaultGregorianDate());
  const [timeSelected, setTimeSelected] = useState('')

  const videoRef = useRef();

  const { trigger, data: dataEvent, isLoading: isLoadingEvent, isMutating } = useSWRMutation(`storage/hls`, postRequest)


  const [filters, setFilters] = useQueryParams({
    camera_selected: withDefault(StringParam, 'JSliFLuPcppSHOoKACGUqhGHsXGCPz')
  })

  const getDayTimestamps = (dateStr) => {
    const [day, month, year] = dateStr.split("-").map(Number);

    // Start of the day (local time)
    const start = new Date(year, month - 1, day, 0, 0, 0);
    const end = new Date(year, month - 1, day, 23, 59, 59);

    return {
      startTimestamp: Math.floor(start.getTime() / 1000),
      endTimestamp: Math.floor(end.getTime() / 1000),
    };
  };

  const { startTimestamp, endTimestamp } = getDayTimestamps(date);


  useEffect(() => {
    videoRef.current.src = ''
    setTimeSelected('')
    trigger({ end: endTimestamp, start: startTimestamp, device: [filters?.camera_selected] })
  }, [startTimestamp, endTimestamp, filters])

  const convertTimestampToTime = (timestamp) => {
    const date = new Date(timestamp * 1000); // Convert to milliseconds
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };


  const handleTimeClick = (val) => {

    setTimeSelected(val?.timestamp)

    if (videoRef.current) {
      videoRef.current.src = val?.url;
      videoRef.current.play(); // Optional: auto-play after seek
    }
  };

  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} date={date} setDate={setDate} />
      <Grid templateColumns='repeat(1, 1fr)' gap={6} mt={'32px'}>

        <Box border="1px solid #ccc" borderRadius="8px" overflow="hidden" p={4} padding={'40px'}>
          <Flex direction={{ base: "column", md: "row" }} gap={4} position={'relative'} height={'600px'}>

            {/* Right: Time List */}
            <Box flex="1" maxH="600px" overflowY="auto">
              {dataEvent?.data?.data?.length ? <VStack align="stretch" spacing={2}>
                {!isMutating ? dataEvent?.data?.data?.map((it) => (it?.media_fragments?.map((val, idx) => (
                  <Button
                    key={idx}
                    onClick={() => handleTimeClick(val)}
                    colorScheme="teal"
                    variant="ghost"
                    size="sm"
                    height={'35px'}
                    bgColor={timeSelected == val?.timestamp ? 'teal' : ''}
                    color={timeSelected == val?.timestamp ? 'white' : 'teal'}
                    mx={'10px'}
                  >
                    {toPersianDigits(convertTimestampToTime(val?.timestamp))}
                  </Button>
                )))) : <Center><Spinner /></Center>}
              </VStack> : <Text fontWeight={'bold'}>موردی یافت نشد!</Text>}
            </Box>

            <Box flex="2" height={'200px'}>
              <video
                ref={videoRef}
                controls
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Box>
          </Flex>
        </Box>
      </Grid>

    </div>
  )
}

export default Index
