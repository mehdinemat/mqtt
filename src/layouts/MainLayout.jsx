import { Box } from '@chakra-ui/react'
import RightSidebar from '../components/layout/RightSidebar'
import PageHeader from '../components/layout/PageHeader'

const MainLayout = ({ children, title }) => {
  return (
    <Box display="flex" p={'32px'} w={'100%'}>
      <Box flex="1" pr="272px">
        <PageHeader title={'داشبورد'} date={'۸ فروردین ۱۴۰۴، چهارشنبه_۱۲:۲۴'} />
        {children}
      </Box>
      <RightSidebar />
    </Box>
  )
}

export default MainLayout
