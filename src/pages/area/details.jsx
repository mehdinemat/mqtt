import { Grid, GridItem, HStack, Input, InputGroup, InputRightElement, Tab, TabList, TabPanel, TabPanels, Tabs, VStack } from '@chakra-ui/react'
import React, { useState } from 'react'
import VideoCard from '../../components/ui/videoCard'
import NoStream from '../../components/common/noStream'
import OnvifDetails from '../../components/common/onvifDetails'
import CameraSpecific from '../../components/common/cameraSpecific'
import PermissionsCard from '../../components/common/permissionsCard'
import SettingsCamera from '../../components/common/settingsCamera'
import CreatePrist from '../../components/common/createPrist'
import PristList from '../../components/common/pritsList'
import PristListCamera from '../../components/common/pristListCamera'
import CardBar from '../../components/ui/cardBar'
import useSWR from 'swr'
import GroupInfo from '../../components/common/groupInfo'
import OpenFile from '../../components/common/openFile'
import SimpleTableGroup from '../../components/common/simpleTableGroup'
import SimpleTableAccount from '../../components/common/simpleTableAccounts'
import LocationCard from '../../components/ui/locationCard'
import PieChart from '../../components/ui/pieChart'
import SimpleTableArea from '../../components/common/simpleTableArea'
import SimpleTableAreaDetails from '../../components/common/simpleTableAreaDetails'
import { IoSearch } from 'react-icons/io5'
import VideoCard2 from '../../components/ui/videoCard2'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'

const header = [
  { label: 'نام', key: 'name' },
  { label: 'آخرین فعالیت', key: 'state' },
  { label: 'بیشترین فعالیت', key: 'camera' },
  { label: 'وضعیت', key: 'status' },
  { label: 'ONVIF', key: 'onvif' },
  { label: '', key: 'action' },

]


const Details = () => {

  const [filters, setFilters] = useQueryParams({
      group_filter: withDefault(StringParam, 3)
    })

  const [search, setSearch] = useState('')

  const [streamType, setStreamType] = useState([{ type: 'hd', key: '' }])


  const { data, isLoading } = useSWR(`devices`)

  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`groups`)

  const { data: dataWall, isLoading: isLoadingWall, mutate: mutateWall } = useSWR(`user/accounts`)

  const { data: dataStatistics, isLoading: isLoadingStatistics } = useSWR(`tasks/statistics`)
  const { data: dataDeviceStatistics, isLoading: isLoadingDeviceStatistics } = useSWR(`devices/meta/statistics`)
  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)
  const { data: dataSites, isLoading: isLoadingSites } = useSWR(`sites`)

  const filteredData = dataDevice && dataDevice.filter(item =>
    item.analytics[0]?.cameraname?.toLowerCase().includes(search.toLowerCase())
  );



  return (
    <div>

      <Tabs variant="soft-rounded" colorScheme="green">
        <TabList
          bgColor={"gray.50"}
          p="2"
          display="inline-flex"
          borderRadius={"10px"}
        >
          <Tab
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            نمای کلی
          </Tab>
          <Tab
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            دوربین های اختصاصی
          </Tab>
          <Tab
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            پخش زنده
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel as={VStack} gap={6} w={'100%'}>
            <Grid templateColumns='repeat(4, 1fr)' gap={6} w={'100%'}>
              <CardBar bgcolor={'#FFEBEC'} title={'دوربین های آنلاین'} data={dataDeviceStatistics?.data?.online} total={dataDeviceStatistics?.data?.total} />
              <CardBar bgcolor={'#EBF1FF'} title={'سایت های آنلاین'} data={dataStatistics?.data?.open} total={dataStatistics?.data?.total} />
              <CardBar bgcolor={'#FFF3EB'} title={'دوربین های باز'} data={dataStatistics?.data?.open} />
              <CardBar bgcolor={'#E0FAEC'} title={'میانگین آپلود'} data={dataStatistics?.data?.open} />
            </Grid>
            <Grid templateColumns='repeat(3, 1fr)' gap={6} w={'100%'}>
              <GridItem colSpan={2}>
                <LocationCard data={dataSites?.[0]} />
              </GridItem>
              <OpenFile />
            </Grid>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns="repeat(1, 1fr)" gap={6}>
              <GridItem>
                <SimpleTableAreaDetails header={header} data={filteredData} />
              </GridItem>
            </Grid>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns={`repeat(${filters?.group_filter}, 1fr)`} gap={6}>
              {
                filteredData && filteredData?.map((item) => (
                  item?.analytics?.map((key) => (
                    streamType?.find((val) => (val?.key == key?.key))?.type == 'sd' ? <VideoCard deviceKey={key?.key} name={key?.cameraname} col={filters?.group_filter} setStreamType={setStreamType} streamType={streamType?.find((val) => (val?.key == key?.key))} st={streamType} /> : <VideoCard2 deviceKey={key?.key} name={key?.cameraname} col={filters?.group_filter} setStreamType={setStreamType} streamType={streamType?.find((val) => (val?.key == key?.key)) || { type: 'hd', key: key?.key }} st={streamType} />
                  ))
                ))
              }
            </Grid>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
}

export default Details
