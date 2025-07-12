import React, { useEffect } from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { useQueryParams } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Grid } from '@chakra-ui/react'
import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'
import axios from 'axios'
import { baseUrl } from '../../lib/api'


const postRequest = (url, { arg }) => {

  return axios.post(baseUrl + url, arg, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })

}

const Index = () => {

  const [filters, setFilters] = useQueryParams({

  })

  const { data, isLoading } = useSWR(`devices`)
  const { trigger, data: dataRecord, isLoading: isLoadingRecord } = useSWRMutation(`media`, postRequest)

  useEffect(() => {
    trigger({ viewStyle: "grid", sort: "desc" })
  }, [])

  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} />
      <Grid templateColumns='repeat(3, 1fr)' gap={6}>
        {console.log(dataRecord)}
        {
          dataRecord?.data?.data?.map((item) => (
            item?.images?.map((key) => (
              <VideoCard src={key?.src} name={key?.instanceName} hasFooter={true} details={key}/>
            ))
          ))
        }
      </Grid>

    </div>
  )
}

export default Index
