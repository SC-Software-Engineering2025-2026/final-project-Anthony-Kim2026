import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Lobby from './pages/Lobby'
import Preferences from './pages/Preferences'
import Results from './pages/Results'

export default function App() {
  return (
    <div className="app-bg">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/lobby' element={<Lobby />} />
          <Route path='/preferences' element={<Preferences />} />
          <Route path='/results' element={<Results />} />
        </Routes>
      </main>
    </div>
  )
}
