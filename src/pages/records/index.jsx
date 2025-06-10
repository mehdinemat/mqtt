import React from 'react'
import SearchRecordsBar from '../../components/common/searchRecordsBar'
import { useQueryParams } from 'use-query-params'
import VideoCard from '../../components/ui/videoCard'
import { Grid } from '@chakra-ui/react'
const Index = () => {

  const [filters, setFilters] = useQueryParams({

  })

  return (
    <div>
      <SearchRecordsBar filters={filters} setFilters={setFilters} />
      <Grid templateColumns='repeat(3, 1fr)' gap={6}>
        <VideoCard hasFooter={true} />
        <VideoCard hasFooter={true} />
        <VideoCard hasFooter={true} />
      </Grid>

    </div>
  )
}

export default Index
