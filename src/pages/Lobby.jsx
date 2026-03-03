import React, { useContext, useState } from 'react'
import { TripContext } from '../contexts/TripContext'
import { useNavigate } from 'react-router-dom'
import InviteFriends from '../components/InviteFriends'

export default function Lobby() {
  const { groupMembers, addMember, setCurrentMemberId, groupLocation, setGroupLocation, currentMemberId } = useContext(TripContext)
  const [name, setName] = useState('')
  const [location, setLocation] = useState(groupLocation || '')
  const navigate = useNavigate()

  const handleJoin = () => {
    if (!name.trim()) return
    const member = addMember(name.trim())
    setName('')
    setCurrentMemberId(member.id)
  }

  const currentMember = groupMembers.find(m => m.id === currentMemberId)

  return (
    <section className="card">
      <h2 className="section-title">🚀 Trip Lobby</h2>
      <p className="muted" style={{marginBottom: '20px'}}>
        Join the group and invite your friends! Everyone can add their travel preferences privately.
      </p>

      {currentMember && (
        <div className="success" style={{marginBottom: '20px'}}>
          ✓ You're signed in as <strong>{currentMember.name}</strong>
        </div>
      )}

      <div className="card" style={{background: 'linear-gradient(135deg, #ede9fe, #dbeafe)', marginTop: 0}}>
        <h3 style={{marginTop: 0}}>Join the Trip</h3>
        <div className="form-row">
          <input 
            className="input" 
            placeholder="Enter your name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleJoin()}
          />
          <button className="btn primary" onClick={handleJoin}>Join Group</button>
        </div>
      </div>

      <div className="card" style={{background: 'linear-gradient(135deg, #fef3c7, #fde68a)', marginTop: '20px'}}>
        <h3 style={{marginTop: 0}}>📍 Set Destination</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Where are you going? (e.g., Mammoth, CA)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && setGroupLocation(location.trim())}
          />
          <button
            className="btn primary"
            onClick={() => setGroupLocation(location.trim())}
          >
            Set Location
          </button>
        </div>
        {groupLocation && (
          <div style={{marginTop: '12px', padding: '10px', background: 'white', borderRadius: '8px'}}>
            <strong>Current Destination:</strong> {groupLocation}
          </div>
        )}
      </div>

      <div style={{marginTop: '30px'}}>
        <h3 className="section-title">👥 Group Members ({groupMembers.length})</h3>
        {groupMembers.length === 0 && (
          <div className="muted" style={{textAlign: 'center', padding: '40px'}}>
            No members yet. Be the first to join!
          </div>
        )}
        <ul className="member-list">
          {groupMembers.map((m) => (
            <li key={m.id} className="member-item" style={{
              border: currentMemberId === m.id ? '3px solid var(--accent)' : '2px solid transparent'
            }}>
              <div style={{flex: 1}}>
                <div className="member-name">
                  {m.name}
                  {currentMemberId === m.id && <span className="badge success" style={{marginLeft: '10px'}}>You</span>}
                </div>
                <div className="muted" style={{fontSize: '14px', marginTop: '6px'}}>
                  💵 Budget: ${m.budget || 0} 
                  {m.dateRange ? ` | 📅 ${m.dateRange.start} → ${m.dateRange.end}` : ' | 📅 No dates set'}
                  {m.preferredLocation ? ` | 📍 ${m.preferredLocation}` : ''}
                </div>
              </div>
              <div style={{display: 'flex', gap: '8px'}}>
                <button className="btn small" onClick={() => setCurrentMemberId(m.id)}>
                  {currentMemberId === m.id ? '✓ You' : 'Set as Me'}
                </button>
                <button 
                  className="btn small primary" 
                  onClick={() => {
                    setCurrentMemberId(m.id)
                    navigate('/preferences')
                  }}
                >
                  Edit Preferences
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={{marginTop: '30px'}}>
        <button 
          className="btn primary" 
          onClick={() => navigate('/results')}
          style={{width: '100%', padding: '16px', fontSize: '18px', fontWeight: '700'}}
        >
          View Results & Vote →
        </button>
      </div>

      <InviteFriends lobbyId={groupLocation || 'default'} />
    </section>
  )
}
