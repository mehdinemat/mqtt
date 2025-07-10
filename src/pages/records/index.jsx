import React from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { useQueryParams } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Grid } from '@chakra-ui/react'
import useSWR from 'swr'
const Index = () => {

  const [filters, setFilters] = useQueryParams({

  })

  const { data, isLoading } = useSWR(`devices`)


  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} />
      <Grid templateColumns='repeat(3, 1fr)' gap={6}>
        {
          data?.map((item) => (
            item?.analytics?.map((key) => (
              <VideoCard deviceKey={key?.key} />
            ))
          ))
        }
      </Grid>

    </div>
  )
}

export default Index
