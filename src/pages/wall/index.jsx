import React from 'react'
import SimpleTable from '../../components/common/simpleTable'
import { IoCheckbox, IoPencil, IoTrash } from 'react-icons/io5'
import { HStack } from '@chakra-ui/react'
import { CiTrash } from "react-icons/ci";
import { FiEdit2 } from "react-icons/fi";
import { IoEyeOutline } from "react-icons/io5";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { PiTrashSimpleLight } from 'react-icons/pi';
import useSWR from 'swr';

const header = [
  { label: 'نام', key: 'name' },
  { label: 'منطقه', key: 'state' },
  { label: 'دوربین', key: 'camera' },
  { label: 'گروه', key: 'group' },
  { label: 'وضعیت', key: 'status' },
  { label: '', key: 'action' },

]
const tableList = [
  {
    name: 'name', state: "دیوار ویدیویی ۲۱", camera: 'camear', group: 'group', status: <IoIosCheckmarkCircle color='green' fontSize={'20px'} />, action: <HStack>
      <IoEyeOutline fontSize={'15px'} />
      <PiTrashSimpleLight fontSize={'15px'} />
      <FiEdit2 fontSize={'15px'} />
    </HStack>
  },
  {
    name: 'name', state: "دیوار ویدیویی ۲2", camera: 'camear', group: 'group', status: <IoIosCheckmarkCircle color='green' fontSize={'20px'} />, action: <HStack>
      <IoEyeOutline fontSize={'15px'} />
      <PiTrashSimpleLight fontSize={'15px'} />
      <FiEdit2 fontSize={'15px'} />
    </HStack>
  },
  {
    name: 'name', state: "دیوار ویدیویی ۲3", camera: 'camear', group: 'group', status: <IoIosCheckmarkCircle color='green' fontSize={'20px'} />, action: <HStack>
      <IoEyeOutline fontSize={'15px'} />
      <PiTrashSimpleLight fontSize={'15px'} />
      <FiEdit2 fontSize={'15px'} />
    </HStack>
  },
]
const Index = () => {

  const { data: dataWall, isLoading: isLoadingWall, mutate: mutateWall } = useSWR(`videowalls`)

  return (
    <div>
      {dataWall?.data && <SimpleTable header={header} tableList={tableList} data={dataWall?.data} mutate={mutateWall} />}
    </div>
  )
}

export default Index
