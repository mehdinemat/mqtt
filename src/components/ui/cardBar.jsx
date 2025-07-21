import { Badge, Card, CardBody, CardHeader, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import persianNumberConvertor from '../common/PersianNumberConverter'

const CardBar = ({ bgcolor, data, title, total, multi = true }) => {
  return (
    <Card borderRadius={'15px'} bgColor={bgcolor} border={'1px'} borderColor={'white'}>
      <CardHeader>
        <Text fontWeight={'700'} fontSize={'18px'}>{title}</Text>
      </CardHeader>
      <CardBody as={HStack}>
        <Text fontSize={'48px'} fontWeight={'700'}>{persianNumberConvertor(data) }</Text>
        {multi && <Badge bgColor={'white'} color={'gray.600'} borderRadius={'15px'} p={'5px'}>از {total}</Badge>}
      </CardBody>
    </Card>
  )
}

export default CardBar
