import React, { useEffect, useState } from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Center, Grid, Text } from '@chakra-ui/react'
import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'
import axios from 'axios'
import { baseUrl } from '../../lib/api'
import { VirtuosoGrid } from 'react-virtuoso';
import { Box, useBreakpointValue } from '@chakra-ui/react';
import toPersianDigits from '../../components/common/PersianNumberConverter'

const CARD_WIDTH = 300;
const CARD_GAP = 16;

const postRequest = (url, { arg }) => {

  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })

}

const Index = () => {

  const [filters, setFilters] = useQueryParams({
    camera_selected: withDefault(StringParam, 'JSliFLuPcppSHOoKACGUqhGHsXGCPz')
  })

  const getDefaultGregorianDate = () => {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = today.getFullYear();

    return `${day}-${month}-${year}`;
  };


  const [date, setDate] = useState(getDefaultGregorianDate());

  const { data, isLoading } = useSWR(`devices`)
  const { trigger, data: dataRecord, isLoading: isLoadingRecord } = useSWRMutation(`media`, postRequest)

  useEffect(() => {
    trigger({ viewStyle: "grid", sort: "desc", dates: [date], instances: [filters?.camera_selected || 'JSliFLuPcppSHOoKACGUqhGHsXGCPz'] })
  }, [date, filters])


  const flattenedData = dataRecord?.data?.data?.flatMap(item => item?.images || []) || [];

  const columns = useBreakpointValue({
    base: 1,
    sm: 2,
    md: 3,
    lg: 3,
    xl: 3,
  });

  const itemContent = (index) => {
    const item = flattenedData[index];
    return (
      <Box p={2}>
        <VideoCard
          src={item.src}
          name={toPersianDigits(item.instanceName)}
          hasFooter={true}
          details={item}
        />
      </Box>
    );
  };

  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} date={date} setDate={setDate} />
      {flattenedData.length ? <VirtuosoGrid
        style={{ height: '100vh', width: '100%' }}
        totalCount={flattenedData.length}
        itemContent={itemContent}
        components={{
          List: React.forwardRef(({ style, children }, ref) => (
            <Box
              ref={ref}
              style={style}
              display="grid"
              gridTemplateColumns={`repeat(${columns}, 1fr)`}
              gap={`${CARD_GAP}px`}
              p={4}
            >
              {children}
            </Box>
          )),
        }}
      /> : <Center height={'calc( 100vh - 300px )'}><Text>موردی یافت نشد!</Text></Center>}
    </div>
  )
}

export default Index
