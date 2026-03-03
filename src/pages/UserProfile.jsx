import React, { useContext } from 'react'
import { useAuth } from '../auth/AuthProvider'
import { TripContext } from '../contexts/TripContext'
import { useNavigate } from 'react-router-dom'

export default function UserProfile() {
  const { user, signOut } = useAuth() || {}
  const { groupMembers, currentMemberId } = useContext(TripContext)
  const navigate = useNavigate()

  const currentMember = groupMembers.find(m => m.id === currentMemberId)

  if (!user) {
    return (
      <div className="card">
        <h3>Not signed in</h3>
        <p className="muted">Sign in to save your profile and trip preferences.</p>
        <button className="btn primary" onClick={() => navigate('/login')}>
          Sign In
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="section-title">👤 Your Profile</h2>
      
      <div style={{
        display: 'flex',
        gap: '24px',
        alignItems: 'start',
        padding: '24px',
        background: 'linear-gradient(135deg, #ede9fe, #dbeafe)',
        borderRadius: '12px',
        marginTop: '20px'
      }}>
        <img 
          src={user.photoURL || 'https://via.placeholder.com/100'} 
          alt={user.displayName} 
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '4px solid white',
            boxShadow: 'var(--shadow-md)'
          }} 
        />
        <div style={{flex: 1}}>
          <h3 style={{margin: '0 0 8px 0', fontSize: '24px'}}>{user.displayName}</h3>
          <p className="muted" style={{margin: '0 0 16px 0'}}>{user.email}</p>
          <button 
            className="btn" 
            onClick={signOut}
            style={{padding: '10px 20px'}}
          >
            🚪 Sign Out
          </button>
        </div>
      </div>

      {currentMember && (
        <div className="card" style={{marginTop: '20px', background: 'linear-gradient(135deg, #fef3c7, #fde68a)'}}>
          <h3 style={{marginTop: 0}}>🎯 Current Trip Profile</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <div className="summary-item">
              <span>Name in Trip:</span>
              <strong>{currentMember.name}</strong>
            </div>
            <div className="summary-item">
              <span>Budget:</span>
              <strong>${currentMember.budget || 0}</strong>
            </div>
            <div className="summary-item">
              <span>Available Dates:</span>
              <strong>
                {currentMember.dateRange 
                  ? `${currentMember.dateRange.start} → ${currentMember.dateRange.end}` 
                  : 'Not set'}
              </strong>
            </div>
            {currentMember.preferredLocation && (
              <div className="summary-item">
                <span>Preferred Location:</span>
                <strong>{currentMember.preferredLocation}</strong>
              </div>
            )}
          </div>
          <button 
            className="btn primary" 
            onClick={() => navigate('/preferences')}
            style={{marginTop: '16px', width: '100%'}}
          >
            ✏️ Edit Preferences
          </button>
        </div>
      )}

      {groupMembers.length > 0 && (
        <div className="card" style={{marginTop: '20px'}}>
          <h3 style={{marginTop: 0}}>📊 Trip Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
              <div className="stat-value">{groupMembers.length}</div>
              <div className="stat-label">Total Members</div>
            </div>
            <div className="stat-card" style={{background: 'linear-gradient(135deg, #f093fb, #f5576c)'}}>
              <div className="stat-value">
                {groupMembers.filter(m => m.dateRange).length}
              </div>
              <div className="stat-label">Set Availability</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
