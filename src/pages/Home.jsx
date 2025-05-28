import { Card, CardBody, CardHeader, Grid, GridItem, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import CardBar from '../components/ui/cardBar'
import LocationCard from '../components/ui/locationCard'
import PieChart from '../components/ui/pieChart'
import TableCard from '../components/ui/tableCard'
import EventCard from '../components/ui/eventCard'
const Home = () => {
  return (
    <VStack w={'100%'} gap={'24px'}>
      <Grid templateColumns='repeat(4, 1fr)' gap={6} w={'100%'}>
        <CardBar bgcolor={'#FFEBEC'}/>
        <CardBar bgcolor={'#EBF1FF'}/>
        <CardBar bgcolor={'#FFF3EB'}/>
        <CardBar bgcolor={'#E0FAEC'}/>
      </Grid>
      <Grid templateColumns='repeat(3, 1fr)' gap={6} w={'100%'}>
        <GridItem colSpan={2}>
          <LocationCard />
        </GridItem>
        <PieChart />
      </Grid>
      <Grid templateColumns='repeat(2, 1fr)' gap={6} w={'100%'}>
        <GridItem colSpan={1}>
          <TableCard />
        </GridItem>
        <GridItem colSpan={1}>
          <EventCard />
        </GridItem>
      </Grid>

    </VStack>
  )
}

export default Home
