import {
  Box,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  GridItem,
  HStack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import VideoCard from "../../components/ui/videoCard";
import { CiLocationOn } from "react-icons/ci";
import CamerasDetailsCards from "../../components/common/camerasDeatilsCards";
import NoStream from "../../components/common/noStream";
import PermissionsCard from "../../components/common/permissionsCard";
import ManageCard from "../../components/common/manageCard";
import SettingsCamera from "../../components/common/settingsCamera";
import DefineRegion from "../../components/common/defineRegion";
import SettingsOnvif from "../../components/common/settingsOnvif";
import CreatePrist from "../../components/common/createPrist";
import PristList from "../../components/common/pritsList";
import PristListCamera from "../../components/common/pristListCamera";
import OnvifDetails from "../../components/common/onvifDetails";
import CameraSpecific from "../../components/common/cameraSpecific";
import { useParams } from "react-router-dom";
import useSWR from "swr";




const Index = () => {

  const { id } = useParams()

  const { data, isLoading } = useSWR(`devices/${id}`)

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
            _focus={{ outline: 'none' }}
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            جزئیات
          </Tab>
          <Tab
            _focus={{ outline: 'none' }}
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            مجوزها
          </Tab>
          <Tab
            _focus={{ outline: 'none' }}
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            مدیریت
          </Tab>
          <Tab
            _focus={{ outline: 'none' }}
            _selected={{
              bg: "white",
              color: "gray.900",
              borderRadius: "lg", // You can also use a specific value like "12px"
              boxShadow: "0px 2px 4px 0px #0A0D1414",
            }}
          >
            PTZ
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Grid templateColumns="repeat(2, 1fr)" gap={6}>
              <GridItem as={VStack}>
                <VideoCard height="300px" deviceKey={id} name={'key?.cameraname'} col={'filters?.group_filter'} hasHeader={false} top="20px" src={false} streamType={{ type: 'hd', key: '' }} haveQuality={false} />
                {/* <NoStream height="200px" mt="220px" /> */}
                <OnvifDetails />
                <CameraSpecific data={data} />
              </GridItem>
              <GridItem>
                <CamerasDetailsCards data={data} />
              </GridItem>
            </Grid>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns="repeat(2, 1fr)" gap={6}>
              <PermissionsCard />
              <GridItem></GridItem>
            </Grid>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns="repeat(2, 1fr)" gap={6}>
              <ManageCard data={data} />
              <SettingsCamera />
              <DefineRegion />
              <SettingsOnvif />
            </Grid>
          </TabPanel>
          <TabPanel>
            <Grid templateColumns="repeat(2, 1fr)" gap={6}>
              <GridItem>
                <CreatePrist />
                <PristList />
                <PristListCamera />
              </GridItem>
              <VideoCard />
            </Grid>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  );
};

export default Index;
