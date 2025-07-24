import { HStack, IconButton, Input, InputGroup, InputLeftElement, InputRightElement, Select } from '@chakra-ui/react'
import React from 'react'
import { IoSearch } from 'react-icons/io5'
import { BsApp } from "react-icons/bs";
import { IoGridOutline } from "react-icons/io5";
import { IoAppsOutline } from "react-icons/io5";
import { IoKeypadOutline } from "react-icons/io5";

const SeachLiveBar = ({ filters, setFilters, setSearch }) => {
  return (
    <HStack w={'100%'} justifyContent={'space-between'}>
      <HStack w={'100%'}>
        <InputGroup w={'300px'} >
          <InputRightElement
            pointerEvents="none"
            children={<IoSearch color="#A3A3A3" fontSize={'20px'} />}
          />
          <Input type="text" placeholder="جستجو دوربین" textIndent={'20px'} borderRadius={'8px'} onChange={e => setSearch(e.target.value)} />
        </InputGroup>
        {/* <Select dir='ltr' w={'111px'} borderRadius={'8px'}>
          <option>منطقه 1</option>
          <option>منطقه 2</option>
          <option>منطقه 3</option>
          <option>منطقه 4</option>
        </Select> */}
      </HStack>
      <HStack>
        <IconButton icon={<BsApp />} bgColor={'white'} color={'gray.600'} borderColor={'gray.200'} fontSize={'20px'} onClick={e => setFilters({ group_filter: '1' })} />
        <IconButton icon={<IoGridOutline />} bgColor='white' color={'gray.600'} borderColor={'gray.200'} fontSize={'20px'} onClick={e => setFilters({ group_filter: '2' })} />
        <IconButton icon={<IoAppsOutline />} bgColor='white' color={'gray.600'} borderColor={'gray.200'} fontSize={'20px'} onClick={e => setFilters({ group_filter: '3' })} />
        <IconButton icon={<IoKeypadOutline />} bgColor='white' color={'gray.600'} borderColor={'gray.200'} fontSize={'20px'} onClick={e => setFilters({ group_filter: '4' })} />
      </HStack>
    </HStack>
  )
}

export default SeachLiveBar
