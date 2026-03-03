import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Lobby from './pages/Lobby'
import Preferences from './pages/Preferences'
import Results from './pages/Results'
import Login from './pages/Login'
import UserProfile from './pages/UserProfile'
import RequireAuth from './components/RequireAuth'

export default function App() {
  return (
    <div className="app-bg">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/profile' element={<RequireAuth><UserProfile /></RequireAuth>} />
          <Route path='/lobby' element={<RequireAuth><Lobby /></RequireAuth>} />
          <Route path='/preferences' element={<RequireAuth><Preferences /></RequireAuth>} />
          <Route path='/results' element={<RequireAuth><Results /></RequireAuth>} />
        </Routes>
      </main>
      <footer style={{
        textAlign: 'center',
        padding: '20px',
        color: 'white',
        fontSize: '14px',
        marginTop: '40px',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}>
        <div>✈️ TripSync - Making group travel planning effortless</div>
        <div style={{opacity: 0.8, marginTop: '8px'}}>Built with React, Firebase & ❤️ | © 2026 Anthony Kim</div>
      </footer>
    </div>
  )
}
