import { Grid, Text } from '@chakra-ui/react'
import React from 'react'
import SearchLiveBar from '../../components/common/searchLiveBar'
import VideoCard from '../../components/ui/videoCard'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import { baseUrl } from '../../lib/api'
import axios from 'axios'
import { MqttProvider } from '../../contexts/mqtt'



const Index = () => {

  const { data, isLoading } = useSWR(`devices`)

  const [filters, setFilters] = useQueryParams({
    group_filter: withDefault(StringParam, 3)
  })

  return (
    <div>

      <SearchLiveBar filters={filters} setFilters={setFilters} />
      <Grid templateColumns={`repeat(${filters?.group_filter}, 1fr)`} gap={6}>
        {
          data?.map((item) => (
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
