import { Card, CardBody, CardHeader, Grid, GridItem, HStack, Text, VStack } from '@chakra-ui/react'
import React, { useState } from 'react'
import CardBar from '../components/ui/cardBar'
import LocationCard from '../components/ui/locationCard'
import PieChart from '../components/ui/pieChart'
import TableCard from '../components/ui/tableCard'
import EventCard from '../components/ui/eventCard'
import useSWR from 'swr'
import { useEffect, useRef } from "react";

const Home = () => {

  const { data: dataStatistics, isLoading: isLoadingStatistics } = useSWR(`tasks/statistics`)
  const { data: dataDeviceStatistics, isLoading: isLoadingDeviceStatistics } = useSWR(`devices/meta/statistics`)
  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)
  const { data: dataSites, isLoading: isLoadingSites } = useSWR(`sites`)
  const { data: dataProfile, isLoading: isLoadingProfile } = useSWR(`user/profile`)

  const [avg, setAvg] = useState('')

  useEffect(() => {
    const totalUsage = dataProfile?.user?.activity.reduce((total, item) => {
      return total + (item.usage / (1000 * 1000 * 1000));
    }, 0);
    const averageUsageKB = totalUsage / dataProfile?.user?.activity.length;
    setAvg(averageUsageKB.toFixed(2))
  }, [dataProfile])

  return (
    <VStack w={'100%'} gap={'24px'}>
      <Grid templateColumns='repeat(4, 1fr)' gap={6} w={'100%'}>
        <CardBar bgcolor={'#FFEBEC'} title={'دوربین های آنلاین'} data={dataDeviceStatistics?.data?.online} total={dataDeviceStatistics?.data?.total} subtitle={'دوربین'}/>
        <CardBar bgcolor={'#EBF1FF'} title={'سایت های آنلاین'} data={dataStatistics?.data?.open} total={dataStatistics?.data?.total} subtitle={'منطقه'}/>
        <CardBar bgcolor={'#FFF3EB'} title={'دوربین های باز'} data={dataStatistics?.data?.open} subtitle={'گروه'}/>
        <CardBar bgcolor={'#E0FAEC'} title={'میانگین آپلود'} data={avg + ' گیگابایت'} multi={false} subtitle={'دوربین'}/>
      </Grid>
      <Grid templateColumns='repeat(3, 1fr)' gap={6} w={'100%'}>
        <GridItem colSpan={2}>
          <LocationCard data={dataSites?.[0]} />
        </GridItem>
        <PieChart />
      </Grid>
      <Grid templateColumns='repeat(2, 1fr)' gap={6} w={'100%'}>
        <GridItem colSpan={1}>
          <TableCard data={dataDevice} />
        </GridItem>
        <GridItem colSpan={1}>
          <EventCard />
        </GridItem>
      </Grid>

    </VStack>
  )
}

export default Home
