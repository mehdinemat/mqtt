import { Badge, Card, CardBody, CardHeader, HStack, Text } from '@chakra-ui/react'
import React from 'react'

const CardBar = ({bgcolor}) => {
  return (
    <Card w={'251px'}  borderRadius={'15px'} bgColor={bgcolor} border={'1px'} borderColor={'white'}>
      <CardHeader>
        <Text fontWeight={'700'} fontSize={'18px'}>دوربین های فعال</Text>
      </CardHeader>
      <CardBody as={HStack}>
        <Text fontSize={'48px'} fontWeight={'700'}>10</Text>
        <Badge bgColor={'white'} color={'gray.600'} borderRadius={'15px'} p={'5px'}>از ۳۴ گروه</Badge>
      </CardBody>
    </Card>
  )
}

export default CardBar
