import { Box } from '@chakra-ui/react'
import RightSidebar from '../components/layout/RightSidebar'
import PageHeader from '../components/layout/PageHeader'

const MainLayout = ({ children, title, header }) => {
  return (
    <Box p={'32px'} w={'100%'} >
      <Box w={'100%'} pr="272px" >
        <PageHeader title={'داشبورد'} date={'۸ فروردین ۱۴۰۴، چهارشنبه_۱۲:۲۴'} />
        {/* {header()} */}
        {children}
      </Box>
      <RightSidebar />
    </Box>
  )
}

export default MainLayout
