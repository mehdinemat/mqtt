// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import MainLayout from './layouts/MainLayout'
import Live from './pages/live'
import Records from './pages/records'
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';
import { QueryParamProvider } from 'use-query-params';
import Wall from './pages/wall'
import { HStack } from '@chakra-ui/react'
import { SWRConfig } from 'swr'

const fetcher = (url) =>
  fetch(url, {
    headers: {
      Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NDk2NTcxODgsIm9yaWdfaWF0IjoxNzQ5NTcwNzg4LCJzdWIiOiI1N2UxMDExZTMxNzhhYTZjNWNjNzc0ZDEifQ.WyaGvHIyClROjSCsgutOlMZCIY1a9lSfRIYf1Ql9QEk`,
      'Content-Type': 'application/json',
    },
  }).then((res) => {
    if (!res.ok) throw new Error('Network response was not ok')
    return res.json()
  })

const App = () => (

  <SWRConfig value={{ fetcher }}>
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
            path="/wall"
            element={
              <MainLayout title={'Home'} header={() =>
                <HStack>
                  <Input />
                  <Button>اضافه کردن دیوار</Button>
                </HStack>
              }>
                <Wall />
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

)

export default App
