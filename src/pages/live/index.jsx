import { Grid, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import SearchLiveBar from '../../components/common/searchLiveBar'
import VideoCard from '../../components/ui/videoCard'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import { baseUrl } from '../../lib/api'
import axios from 'axios'
import { MqttProvider } from '../../contexts/mqtt'



const Index = () => {

  const [search, setSearch] = useState('')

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
              <VideoCard deviceKey={key?.key} name={key?.cameraname} col={filters?.group_filter} />
            ))
          ))
        }
      </Grid>
    </div>
  )
}

export default Index
