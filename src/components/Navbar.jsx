import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <h1 className="brand">Trip Planner</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/lobby">Lobby</Link>
          <Link to="/preferences">Preferences</Link>
          <Link to="/results" className="cta">Results</Link>
        </nav>
      </div>
    </header>
  )
}
