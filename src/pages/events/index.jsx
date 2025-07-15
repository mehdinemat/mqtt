import React, { useEffect } from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { useQueryParams } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Grid } from '@chakra-ui/react'
import useSWR from 'swr'
import axios from 'axios'
import { baseUrl } from '../../lib/api'
import useSWRMutation from 'swr/mutation'

const postRequest = (url, { arg }) => {
  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })

}

const Index = () => {

  const { trigger, data: dataEvent, isLoading: isLoadingEvent } = useSWRMutation(`storage/hls`, postRequest)


  const [filters, setFilters] = useQueryParams({

  })

  useEffect(() => {
    trigger({ end: 1750797000, start: 1750710600 })
  }, [])

  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} />
      <Grid templateColumns='repeat(3, 1fr)' gap={6}>
        {console.log(dataEvent?.data?.data)}

        {/* {
  dataEvent?.data?.data?.map((key)=>(

  ))
} */}
        <VideoCard hasFooter={true} />
        <VideoCard hasFooter={true} />
        <VideoCard hasFooter={true} />
      </Grid>

    </div>
  )
}

export default Index
