import { Box, Checkbox, Input, InputGroup, InputRightElement, Stack, Tag, TagCloseButton, TagLabel, Text, VStack, Wrap, WrapItem } from "@chakra-ui/react";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";

export default function MultiSelectComboBox({ value = [], onChange, options, data }) {
  const [search, setSearch] = useState("");

  const toggleItem = (item) => {
    if (value.some((v) => v === item.value)) {
      onChange(value.filter((v) => v !== item.value));
    } else {
      onChange([...value, item.value]);
    }
  };

  const removeItem = (val) => {
    onChange(value.filter((v) => v !== val));
  };

  const filteredOptions = data?.map((item) => ({ label: item?.analytics?.[0]?.cameraname, value: item?.analytics?.[0]?.key }))
  console.log(data?.map((item) => ({ label: item?.analytics?.[0]?.cameraname, value: item?.analytics?.[0]?.key })))
  const selectedLabels = data?.map((item) => ({ label: item?.analytics?.[0]?.cameraname, value: item?.analytics?.[0]?.key })).filter((opt) => value.includes(opt.value));

  return (
    <Box boxShadow="0px 1px 2px 0px #0A0D140F"
      border="1px solid #EBEBEB" borderRadius="8px" p={'10px'} pt={1} w="100%" mt={'20px'}>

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

      <Wrap mb={3}>
        {selectedLabels.map((item) => (
          <WrapItem key={item.value}>
            <Tag size="sm" borderRadius="full" variant="solid" colorScheme="blue">
              <TagLabel>{item.label}</TagLabel>
              <TagCloseButton onClick={() => removeItem(item.value)} />
            </Tag>
          </WrapItem>
        ))}
      </Wrap>

      <VStack align="start" maxH="200px" overflowY="auto" spacing={2}>
        {filteredOptions.length > 0 ? (
          filteredOptions.map((item) => (
            <Stack
              _hover={{ bgColor: 'gray.50' }}
              w={'100%'}
              borderRadius={'6px'}
              padding={'9px'}
              key={item.value}
            >
              <Checkbox
                isChecked={value.includes(item.value)}
                onChange={() => toggleItem(item)}
              >
                <Text fontSize={'12px'} color={'#000000'}>{item.label}</Text>
              </Checkbox>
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
