import { HStack, IconButton, Input, InputGroup, InputLeftElement, InputRightElement, Select } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import { IoSearch } from 'react-icons/io5'
import { BsApp } from "react-icons/bs";
import { IoGridOutline } from "react-icons/io5";
import { IoAppsOutline } from "react-icons/io5";
import { IoKeypadOutline } from "react-icons/io5";
import JalaliDatePicker from '../common/JalaliDatePicker'
import useSWR from 'swr';
import toPersianDigits from './PersianNumberConverter';

const SearchRecordsBar = ({ filters, setFilters, setSearch, date, setDate }) => {

  const { data: dataDevice, isLoading: isLsoadingDevice } = useSWR(`devices`)



  return (
    <HStack w={'100%'} justifyContent={'space-between'}>
      <HStack w={'100%'}>
        {/* <Select dir='ltr' w={'111px'} borderRadius={'8px'}>
          <option>منطقه 1</option>
          <option>منطقه 2</option>
          <option>منطقه 3</option>
          <option>منطقه 4</option>
        </Select> */}
        <Select dir='ltr' w={'111px'} borderRadius={'8px'} onChange={e => setFilters({ camera_selected: e.target.value })} value={filters?.camera_selected}>
          {
            dataDevice?.map((it) => (
              <option value={it?.analytics?.[0]?.key}>{toPersianDigits(it?.analytics?.[0]?.cameraname)}</option>
            ))
          }
        </Select>
        <JalaliDatePicker value={date} onChange={setDate} />

      </HStack>
      <HStack>
        <InputGroup w={'300px'} >
          <InputRightElement
            pointerEvents="none"
            children={<IoSearch color="#A3A3A3" fontSize={'20px'} />}
          />
          <Input type="text" placeholder="جستجو دوربین" textIndent={'20px'} borderRadius={'8px'} onChange={e => setSearch(e.target.value)} />
        </InputGroup>
      </HStack>
    </HStack>
  )
}

export default SearchRecordsBar
