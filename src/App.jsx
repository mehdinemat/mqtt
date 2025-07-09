// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import MainLayout from './layouts/MainLayout'
import Live from './pages/live'
import Records from './pages/records'
import Events from './pages/events'
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';
import { QueryParamProvider } from 'use-query-params';
import Wall from './pages/wall'
import { Button, HStack, Input, useDisclosure } from '@chakra-ui/react'
import { SWRConfig } from 'swr'
import { baseUrl } from './lib/api'
import Cameras from './pages/cameras'
import CamerasDeatils from './pages/cameras_details'
import Accounts from './pages/accounts/index'
import Settings from './pages/settings/index'
import Groups from './pages/groups/index'
import GroupDetails from './pages/groups/groupDetails'
import Area from './pages/area/index'

const fetcher = (url) =>
  fetch(baseUrl + url, {
    headers: {
      Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTIxNDcyNjQsIm9yaWdfaWF0IjoxNzUyMDYwODY0LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.bBvm-m4EzmeVRuuKcaAj__CQFNXOww5ivWEDbtR2M34`,
      'Content-Type': 'application/json',
    },
  }).then((res) => {
    if (!res.ok) throw new Error('Network response was not ok')
    return res.json()
  })

const App = () => {

  const { isOpen: isOpenEditCamera, onOpen: onOpenEditCamera, onClose: onCloseEditCamera } = useDisclosure()


  return <SWRConfig value={{ fetcher }}>
    <Router>
      <QueryParamProvider adapter={ReactRouter6Adapter}>

        <Routes>
          {/* Pages with sidebar */}
          <Route
            path="/"
            element={
              <MainLayout title={'داشبورد'}>
                <Home />
              </MainLayout>
            }
          />
          <Route
            path="/live"
            element={
              <MainLayout title={'پخش زنده'}>
                <Live />
              </MainLayout>
            }
          />
          <Route
            path="/records"
            element={
              <MainLayout title={'ضبط ها'}>
                <Records />
              </MainLayout>
            }
          />
          <Route
            path="/events"
            element={
              <MainLayout title={'آخرین رویداد ها'}>
                <Events />
              </MainLayout>
            }
          />
          <Route
            path="/wall"
            element={
              <MainLayout title={'دیوار ویدئویی'} header={
                <HStack>
                  {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                </HStack>
              }>
                <Wall />
              </MainLayout>
            }
          />
          <Route
            path="/accounts"
            element={
              <MainLayout title={'حساب ها'} header={
                <HStack>
                  {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                </HStack>
              }>
                <Accounts />
              </MainLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <MainLayout title={'تنظیمات'} header={
                <HStack>
                  {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                </HStack>
              }>
                <Settings />
              </MainLayout>
            }
          />
          <Route
            path="/login"
            element={
              <Login />
            }
          />
          <Route
            path="/cameras"
            element={
              <MainLayout title={'دوربین ها'} header={<HStack w={'100%'} justifyContent={'space-between'}>
                <Input w={'200px'} placeholder='جست و جو...' />
                <Button>اضافه کردن دیوار</Button>
              </HStack>
              }>
                <Cameras />
              </MainLayout>
            }
          />
          <Route
            path="/groups"
            element={
              <MainLayout title={'گروه ها'} header={<HStack w={'100%'} justifyContent={'space-between'}>

              </HStack>
              }>
                <Groups />
              </MainLayout>
            }
          />
          <Route
            path="/groups/:id"
            element={
              <MainLayout title={'Home'} header={<HStack w={'100%'} justifyContent={'space-between'}>

              </HStack>
              }>
                <GroupDetails />
              </MainLayout>
            }
          />
          <Route
            path="/area"
            element={
              <MainLayout title={'منطقه ها'} header={<HStack w={'100%'} justifyContent={'space-between'}>

              </HStack>
              }>
                <Area />
              </MainLayout>
            }
          />
          <Route
            path="/cameras_details/:id"
            element={
              <MainLayout title={'Home'} header={<HStack w={'100%'} justifyContent={'end'}>
                <Button colorScheme='blue' onClick={onOpenEditCamera}>ادیت کردن دوربین</Button>
                <Button variant={'outline'}>دوربین بی صدا</Button>
              </HStack>
              } isOpenEditCamera={isOpenEditCamera} onCloseEditCamera={onCloseEditCamera}>
                <CamerasDeatils />
              </MainLayout>
            }
          />
          <Route
            path="/about"
            element={
              <MainLayout>
                <About />
              </MainLayout>
            }
          />

          {/* Pages without sidebar */}
          <Route path="/login" element={<Login />} />
        </Routes>
      </QueryParamProvider>
    </Router>
  </SWRConfig >

}

export default App
