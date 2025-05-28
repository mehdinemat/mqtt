// src/components/layout/PageHeader.jsx
import { Box, Stack, Text } from '@chakra-ui/react'

const PageHeader = ({ title, date }) => {

  return (
    <Box as={Stack} gap={'4px'} textAlign="right" mb={'32px'}>
      <Text fontSize="2xl" fontWeight="bold">
        {title}
      </Text>
      <Text fontSize="sm" color="gray.500">
        {date}
      </Text>
    </Box>
  )
}

export default PageHeader
