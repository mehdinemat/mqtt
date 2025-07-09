import { Grid, GridItem, HStack, Tab, TabList, TabPanel, TabPanels, Tabs, VStack } from '@chakra-ui/react'
import React from 'react'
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

const header = [
  { label: 'نام', key: 'name' },
  { label: 'آخرین فعالیت', key: 'state' },
  { label: 'بیشترین فعالیت', key: 'camera' },
  { label: 'وضعیت', key: 'group' },
  { label: 'Devices', key: 'group' },
  { label: '', key: 'action' },

]


const Index = () => {

  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`groups`)


  const { data: dataStatistics, isLoading: isLoadingStatistics } = useSWR(`tasks/statistics`)
  const { data: dataDeviceStatistics, isLoading: isLoadingDeviceStatistics } = useSWR(`devices/meta/statistics`)
  const { data: dataDevice, isLoading: isLoadingDevice } = useSWR(`devices`)
  const { data: dataSites, isLoading: isLoadingSites } = useSWR(`sites`)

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
        </TabList>

        <TabPanels>
          <TabPanel as={VStack} gap={6}>
            <Grid templateColumns='repeat(4, 1fr)' gap={6} w={'100%'}>
              <CardBar bgcolor={'#FFEBEC'} title={'دوربین های موجود'} data={dataDeviceStatistics?.data?.online || 2} total={dataDeviceStatistics?.data?.total || 2} />
              <CardBar bgcolor={'#EBF1FF'} title={'دوربین های آنلاین'} data={dataStatistics?.data?.open || 2} total={dataStatistics?.data?.total || 2} />
              <CardBar bgcolor={'#FFF3EB'} title={'دوربین های به روزرسانی'} data={dataStatistics?.data?.open || 2} />
              <CardBar bgcolor={'#E0FAEC'} title={'پرونده های باز'} data={dataStatistics?.data?.open || 2} />
            </Grid>
            <HStack w={'100%'} gap={6} alignItems={'start'}>
              <GroupInfo />
              <OpenFile />
            </HStack>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns="repeat(1, 1fr)" gap={6}>
              <GridItem>
                <SimpleTableGroup header={header} data={dataGroup} />
              </GridItem>
            </Grid>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
}

export default Index
