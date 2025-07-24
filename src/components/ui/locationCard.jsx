import { Box, Card, CardBody, CardHeader, Grid, GridItem, HStack, IconButton, Select, Text } from '@chakra-ui/react'
import React from 'react'
import { BsPin } from "react-icons/bs";
import { IoCheckmarkDone } from 'react-icons/io5';
import { IoMdOptions } from "react-icons/io";
import MapWithAccordion from '../../components/MapWithAccordion'
import CameraInfo from '../ui/cameraInfo'
import { useNavigate } from 'react-router-dom';

const LocationCard = ({ data }) => {

  const navigate = useNavigate()

  const handleClickArea = ()=>{
    navigate('/area')
  }
  
  
  return (
    <Card variant={'outline'} height={'340px'} borderRadius={'15px'}>
      <CardHeader>
        <HStack w={'100%'} justifyContent={'space-between'}>
          <HStack>
            <HStack>
              <BsPin fontSize={'20px'} />
              <Text textStyle={'titleText'} fontSize={'18px'} lineHeight={'38px'}>{data?.address?.region}</Text>
            </HStack>
            <HStack>
              <Box
                boxSize="40px"
                bg="green.400"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                height={'8px'}
                width={'8px'}
              />
              <Text fontSize={'10px'} fontWeight={'500'}>فعال: ۴</Text>
              <Box
                boxSize="40px"
                bg="red.400"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                height={'8px'}
                width={'8px'}
              />
              <Text fontSize={'10px'}>غیرفعال: ۲۲</Text>
              <Box
                boxSize="40px"
                bg="yellow.400"
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="white"
                height={'8px'}
                width={'8px'}
              />
              <Text fontSize={'10px'}>هشداردار: ۲</Text>
            </HStack>
          </HStack>
          <HStack>
            {/* <Select dir='ltr' _focusVisible={{borderColor:'none'}}>
              <option>گزینه 1</option>
              <option>گزینه 2</option>
              <option>گزینه 2</option>
            </Select> */}
            <IconButton icon={<IoMdOptions />} colorScheme='gray' _hover={{ borderColor: 'none' }} _focus={{ outline: 'none' }} onClick={e => handleClickArea()} />
          </HStack>
        </HStack>
      </CardHeader>
      <CardBody pt={0}>
        <Grid templateColumns='repeat(3, 1fr)' gap={6}>
          <GridItem w='100%' colSpan={2}>
            {data?.address?.geometry?.location?.lat && <MapWithAccordion data={data} />}
          </GridItem>
          <GridItem w='100%' >
            <CameraInfo data={data} />
          </GridItem>

        </Grid>
      </CardBody>
    </Card>
  )
}

export default LocationCard
