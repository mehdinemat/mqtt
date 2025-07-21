import { Button, ButtonGroup, Center, Grid, HStack, IconButton, Input, InputGroup, InputLeftAddon, InputRightAddon, InputRightElement, Text, useToast, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import SearchLiveBar from '../../components/common/searchLiveBar'
import VideoCard from '../../components/ui/videoCard'
import VideoCard2 from '../../components/ui/videoCard2'
import { StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import { baseUrl } from '../../lib/api'
import axios from 'axios'
import { MqttProvider } from '../../contexts/mqtt'
import { useParams } from 'react-router-dom'
import useSWRMutation from 'swr/mutation'
import { IoKey } from 'react-icons/io5'

import { IoLockClosedOutline } from "react-icons/io5";

const requestPost = (url, { arg }) => {
  return axios.post(baseUrl + url, arg)
}

const Details = () => {

  const toast = useToast()

  const { id } = useParams()

  const [search, setSearch] = useState('')
  const [streamType, setStreamType] = useState([{ type: 'hd', key: '' }])

  const [pass, setPass] = useState('')
  const [addPass, setAddPass] = useState(false)


  const { data, isLoading } = useSWR(`devices`)
  const { trigger: triggerDecrypt, isLoading: isLoadingDecrypte, data: dataEncrypt } = useSWRMutation(`videowalls/decrypt`, requestPost, {
    onSuccess: (data) => {
      console.log(data)
      if (data?.status === 200) {
        setAddPass(true)
      } else {
        toast({
          title: 'خطا!',
          description: 'رمز عبور اشتباه است',
          status: 'error', // 'info' | 'warning' | 'error' also available
          duration: 3000,     // milliseconds
          isClosable: true,
          position: 'top-right', // default is 'bottom'
        });
      }
    }
  })

  const [filters, setFilters] = useQueryParams({
    group_filter: withDefault(StringParam, 3)
  })



  const filteredData = data && data.filter(item =>
    item.analytics[0]?.cameraname?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    console.log(dataEncrypt?.data?.data?.cameras?.map((item) => item?.key))
  }, [dataEncrypt])

  const handleSendPass = () => {
    triggerDecrypt({ pass_code: pass, fingerprint: id })
  }


  return (
    <div>

      {addPass ? <Grid templateColumns={`repeat(${filters?.group_filter}, 1fr)`} gap={1}>
        {
          // streamType?.find((val) => (val?.key == key?.key))?.type == 'sd' ? <VideoCard deviceKey={key?.key} name={key?.cameraname} col={filters?.group_filter} setStreamType={setStreamType} streamType={streamType?.find((val) => (val?.key == key?.key))} st={streamType} /> :
          dataEncrypt?.data && dataEncrypt?.data?.data?.cameras?.map((item) => (
            <VideoCard2 deviceKey={item?.key} name={''} col={filters?.group_filter} setStreamType={setStreamType} streamType={{ type: 'hd', key: item?.key }} st={streamType} hasHeader={false} hasFooter={false} haveQuality={false}/>
          ))
        }
      </Grid> : <Center as={VStack} height={'100vh'}>
        <IoKey size={'55px'} />
        <Text fontWeight={'bold'} fontSize={'20px'} mb={'20px'}>دیوار ویدئویی شما محافظت شده است</Text>
        <HStack>
          <InputGroup>
            <Input type='password' placeholder='رمز عبور' onChange={e => setPass(e.target.value)} />
            <InputLeftAddon cursor={'pointer'} onClick={e => handleSendPass()} >
              <IoKey /></InputLeftAddon>
          </InputGroup>
        </HStack>
      </Center>}
    </div>
  )
}

export default Details
