import { Grid, Text } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import SearchLiveBar from '../../components/common/searchLiveBar'
import VideoCard from '../../components/ui/videoCard'
import VideoCard2 from '../../components/ui/videoCard2'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import { baseUrl } from '../../lib/api'
import axios from 'axios'
import { MqttProvider } from '../../contexts/mqtt'
import toPersianDigits from '../../components/common/PersianNumberConverter'



const Index = () => {

  const [search, setSearch] = useState('')
  const [streamType, setStreamType] = useState([{ type: 'sd', key: '' }])


  const { data, isLoading } = useSWR(`devices`)

  const [filters, setFilters] = useQueryParams({
    group_filter: withDefault(StringParam, 3)
  })



  const filteredData = data && data.filter(item =>
    item.analytics[0]?.cameraname?.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div>

      <SearchLiveBar filters={filters} setFilters={setFilters} setSearch={setSearch} />
      <Grid templateColumns={`repeat(${filters?.group_filter}, 1fr)`} gap={6}>
        {
          filteredData && filteredData?.map((item) => (
            item?.analytics?.map((key) => (
              streamType?.find((val) => (val?.key == key?.key))?.type == 'hd' ?  <VideoCard2 deviceKey={key?.key} name={toPersianDigits(key?.cameraname)} col={filters?.group_filter} setStreamType={setStreamType} streamType={streamType?.find((val) => (val?.key == key?.key)) || { type: 'hd', key: key?.key }} st={streamType} /> :<VideoCard deviceKey={key?.key} name={toPersianDigits(key?.cameraname)} col={filters?.group_filter} setStreamType={setStreamType} streamType={streamType?.find((val) => (val?.key == key?.key))|| { type: 'sd', key: key?.key }} st={streamType} />
            ))
          ))
        }
      </Grid>
    </div>
  )
}

export default Index
