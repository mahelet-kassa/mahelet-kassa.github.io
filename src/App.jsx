import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Chrome } from './components/Chrome'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import Home from './pages/Home'
import Study from './pages/Study'
import WorkIndex from './pages/WorkIndex'
import Writing from './pages/Writing'

function App() {
  return (
    <BrowserRouter>
      <Chrome>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkIndex />} />
          <Route path="/work/:slug" element={<Study />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Chrome>
    </BrowserRouter>
  )
}

export default App
