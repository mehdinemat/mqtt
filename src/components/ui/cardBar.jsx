import { Badge, Card, CardBody, CardHeader, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import persianNumberConvertor from '../common/PersianNumberConverter'

const CardBar = ({ bgcolor, data, title, total, multi = true, subtitle = '' }) => {
  return (
    <Card borderRadius={'15px'} bgColor={bgcolor} border={'1px'} borderColor={'white'} pr={'32px'} >
      <CardHeader>
        <Text fontWeight={'bold'} fontSize={'18px'} color={'gray.900'} lineHeight={'38px'} letterSpacing={'16px'}>{title}</Text>
      </CardHeader>
      <CardBody as={HStack}>
        <Text fontSize={'48px'} fontWeight={'700'}>{data && persianNumberConvertor(data)}</Text>
        {multi && <Badge bgColor={'white'} color={'gray.600'} borderRadius={'15px'} p={'5px'}>از {total} {subtitle}</Badge>}
      </CardBody>
    </Card>
  )
}

export default CardBar
