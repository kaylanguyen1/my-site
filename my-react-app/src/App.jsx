import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Work from './pages/Work'
import Resume from './pages/Resume'

function App() {

  return (
    /* Navigation within site to different tabs */
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/work" element={<Work />} />
      <Route path="/resume" element={<Resume />} />
    </Routes>
  )
}

export default App
