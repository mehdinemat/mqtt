import { Button, HStack, IconButton, Input, InputGroup, InputRightElement, Select, useDisclosure } from '@chakra-ui/react'
import React from 'react'
import { BsApp } from 'react-icons/bs'
import { IoAdd, IoAppsOutline, IoGridOutline, IoKeypadOutline, IoSearch } from 'react-icons/io5'
import WallModal from '../ui/wallModal'

const SearchWallBar = ({ registerWall, control, handleSubmit, onOpen, onClose, isOpen, setSearch }) => {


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
        <Select dir='ltr' w={'111px'} borderRadius={'8px'}>
          <option>منطقه 1</option>
          <option>منطقه 2</option>
          <option>منطقه 3</option>
          <option>منطقه 4</option>
        </Select>
      </HStack>
      <HStack>
        <Button bgColor='blue.500' rightIcon={<IoAdd />} onClick={onOpen}>اضافه کردن دیوار</Button>
      </HStack>

      <WallModal isOpen={isOpen} onOpen={onOpen} onClose={onClose} registerWall={registerWall} control={control} handleSubmit={handleSubmit} />

    </HStack >
  )
}

export default SearchWallBar
