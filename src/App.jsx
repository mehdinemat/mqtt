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

const fetcher = (url) =>
  fetch(baseUrl + url, {
    headers: {
      Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NTE5NzIzNjgsIm9yaWdfaWF0IjoxNzUxODg1OTY4LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.3aJou2rWyMI6X9xmY0S6KhDtBoEVMpoHfwQ2BRj1GX4`,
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
              <MainLayout title={'Home'}>
                <Home />
              </MainLayout>
            }
          />
          <Route
            path="/live"
            element={
              <MainLayout title={'Home'}>
                <Live />
              </MainLayout>
            }
          />
          <Route
            path="/records"
            element={
              <MainLayout title={'Home'}>
                <Records />
              </MainLayout>
            }
          />
          <Route
            path="/events"
            element={
              <MainLayout title={'Home'}>
                <Events />
              </MainLayout>
            }
          />
          <Route
            path="/wall"
            element={
              <MainLayout title={'Home'} header={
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
            path="/cameras"
            element={
              <MainLayout title={'Home'} header={<HStack w={'100%'} justifyContent={'space-between'}>
                <Input w={'200px'} placeholder='جست و جو...' />
                <Button>اضافه کردن دیوار</Button>
              </HStack>
              }>
                <Cameras />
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
  </SWRConfig>

}

export default App
