import React from 'react'
import SimpleTable from '../../components/common/simpleTable'
import SimpleTableAccount from '../../components/common/simpleTableAccounts'
import useSWR from 'swr'

const header = [
  { label: 'نام', key: 'name' },
  { label: 'نام کاربری', key: 'state' },
  { label: 'نقش', key: 'camera' },
  { label: 'گروه', key: 'group' },
  { label: 'منطقه', key: 'group' },
  { label: 'دوربین', key: 'group' },
  { label: 'وضعیت', key: 'status' },
  { label: '', key: 'action' },

]

const Index = () => {

  const { data: dataWall, isLoading: isLoadingWall, mutate: mutateWall } = useSWR(`user/accounts`)


  return (
    <div>
      <SimpleTableAccount header={header} data={dataWall} mutate={mutateWall} />

    </div>
  )
}

export default Index
