// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import MainLayout from './layouts/MainLayout'

const App = () => (
  <Router>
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
  </Router>
)

export default App
