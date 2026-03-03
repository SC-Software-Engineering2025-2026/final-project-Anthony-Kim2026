import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { TripContext } from '../contexts/TripContext'
import { useAuth } from '../auth/AuthProvider'

export default function Navbar() {
  const location = useLocation()
  const { groupMembers } = useContext(TripContext)
  const { user } = useAuth() || {}

  const isActive = (path) => location.pathname === path

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" style={{textDecoration: 'none'}}>
          <h1 className="brand">✈️ TripSync</h1>
        </Link>
        <nav style={{display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap'}}>
          <Link to="/" style={isActive('/') ? {background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)'} : {}}>
            Home
          </Link>
          <Link to="/lobby" style={isActive('/lobby') ? {background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)'} : {}}>
            Lobby {groupMembers.length > 0 && <span className="badge primary">({groupMembers.length})</span>}
          </Link>
          <Link to="/preferences" style={isActive('/preferences') ? {background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)'} : {}}>
            Preferences
          </Link>
          <Link to="/results" className="cta">
            Results & Vote
          </Link>
          {user ? (
            <Link to="/profile" style={{marginLeft: '8px'}}>
              <img 
                src={user.photoURL || 'https://via.placeholder.com/32'} 
                alt={user.displayName}
                style={{width: '32px', height: '32px', borderRadius: '50%', border: '2px solid var(--accent)'}}
              />
            </Link>
          ) : (
            <Link to="/login" style={{marginLeft: '8px', fontSize: '14px'}}>
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
