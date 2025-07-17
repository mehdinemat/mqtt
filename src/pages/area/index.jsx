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
import SimpleTableAccount from '../../components/common/simpleTableAccounts'
import LocationCard from '../../components/ui/locationCard'
import PieChart from '../../components/ui/pieChart'
import SimpleTableArea from '../../components/common/simpleTableArea'

const header = [
  { label: 'نام', key: 'name' },
  { label: 'آدرس', key: 'state' },
  { label: 'دوربین', key: 'camera' },
  { label: '', key: 'action' },

]


const Index = () => {

  const { data: dataSites, isLoading: isLoadingSites } = useSWR(`sites`)

  return (
    <div>
      <Grid templateColumns="repeat(1, 1fr)" gap={6}>
        <GridItem>
          <SimpleTableArea header={header} data={dataSites} />
        </GridItem>
      </Grid>
    </div>
  )
}

export default Index
