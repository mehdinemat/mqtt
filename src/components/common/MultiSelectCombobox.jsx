import {
  Box,
  Checkbox,
  Input,
  VStack,
  Text,
  Tag,
  TagLabel,
  TagCloseButton,
  Wrap,
  WrapItem,
  Radio,
  InputGroup,
  InputRightElement,
  Stack,
} from "@chakra-ui/react";
import { useState } from "react";
import { IoAdd } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";


export default function MultiSelectAlwaysOpen({ data }) {
  const [selectedItems, setSelectedItems] = useState([]);
  const [search, setSearch] = useState("");
  console.log(data?.map((item) => (item?.analytics?.[0]?.cameraname)))
  const options = data?.map((item) => (item?.analytics?.[0]?.cameraname))
  const toggleItem = (item) => {
    setSelectedItems((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const removeItem = (item) => {
    setSelectedItems((prev) => prev.filter((i) => i !== item));
  };

  const filteredOptions = options.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box boxShadow="0px 1px 2px 0px #0A0D140F"
      border="1px solid #EBEBEB" borderRadius="8px" p={'10px'} pt={1} w="100%" mt={'20px'}>
      {/* Search box */}
      <InputGroup>
        <Input
          border={'none'}
          borderBottom={'1px'}
          borderBottomColor={'gray.200'}
          placeholder="جستجو"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          mb={3}
          textIndent={'20px'}
        />
        <InputRightElement>
          <CiSearch fontSize={'20px'} color="gray" />
        </InputRightElement>
      </InputGroup>

      {/* Selected items (as tags) */}
      <Wrap mb={3}>
        {selectedItems.map((item) => (
          <WrapItem key={item}>
            <Tag size="sm" borderRadius="full" variant="solid" colorScheme="blue">
              <TagLabel>{item}</TagLabel>
              <TagCloseButton onClick={() => removeItem(item)} />
            </Tag>
          </WrapItem>
        ))}
      </Wrap>

      {/* Always-visible list with checkboxes */}
      <VStack align="start" maxH="200px" overflowY="auto" spacing={2}>
        {filteredOptions.length > 0 ? (
          filteredOptions.map((item) => (
            <Stack _hover={{ bgColor: 'gray.50' }} bg={selectedItems.includes(item) ?'gray.100' :'none'} w={'100%'} borderRadius={'6px'} padding={'9px'}>
              <Radio
                size={'lg'}
                key={item}
                isChecked={selectedItems.includes(item)}
                onChange={() => toggleItem(item)}

              >
                <Text fontSize={'12px'} color={'#000000'} >{item}</Text>
              </Radio>
            </Stack>
          ))
        ) : (
          <Text fontSize="sm" color="gray.500">
            نتیجه یافت نشد.
          </Text>
        )}
      </VStack>
    </Box>
  );
}
