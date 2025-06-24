import { Box, Card, CardBody, CardHeader, Divider, Grid, GridItem, HStack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import VideoCard from '../../components/ui/videoCard'
import { CiLocationOn } from 'react-icons/ci'
import CamerasDetailsCards from '../../components/common/camerasDeatilsCards'
import NoStream from '../../components/common/noStream'

const Index = () => {
  return (
    <div>
      <Tabs variant='soft-rounded' colorScheme='green'>
        <TabList bgColor={'gray.50'} p="2" display="inline-flex" borderRadius={'10px'}>
          <Tab
            _selected={{
              bg: 'white',
              color: 'gray.900',
              borderRadius: 'lg', // You can also use a specific value like "12px"
              boxShadow: '0px 2px 4px 0px #0A0D1414',

            }}
          >
            جزئیات
          </Tab>
          <Tab
            _selected={{
              bg: 'white',
              color: 'gray.900',
              borderRadius: 'lg', // You can also use a specific value like "12px"
              boxShadow: '0px 2px 4px 0px #0A0D1414',

            }}
          >
            مجوزها
          </Tab>
          <Tab
            _selected={{
              bg: 'white',
              color: 'gray.900',
              borderRadius: 'lg', // You can also use a specific value like "12px"
              boxShadow: '0px 2px 4px 0px #0A0D1414',

            }}
          >
            مدیریت
          </Tab>
          <Tab
            _selected={{
              bg: 'white',
              color: 'gray.900',
              borderRadius: 'lg', // You can also use a specific value like "12px"
              boxShadow: '0px 2px 4px 0px #0A0D1414',

            }}
          >
            PTZ
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Grid templateColumns='repeat(2, 1fr)' gap={6}>
              <GridItem >
                <VideoCard />
                <NoStream/>
                <CamerasDetailsCards />
                <CamerasDetailsCards />
              </GridItem>
              <GridItem >
                <CamerasDetailsCards />
              </GridItem>
            </Grid>
          </TabPanel>
          <TabPanel>
            <p>two!</p>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
}

export default Index
