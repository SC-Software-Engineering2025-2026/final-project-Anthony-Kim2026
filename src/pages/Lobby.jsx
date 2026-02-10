import React, { useContext, useState } from 'react'
import { TripContext } from '../contexts/TripContext'
import { useNavigate } from 'react-router-dom'
import InviteFriends from '../components/InviteFriends'

export default function Lobby() {
  const { groupMembers, addMember, setCurrentMemberId, groupLocation, setGroupLocation } = useContext(TripContext)
  const [name, setName] = useState('')
  const [location, setLocation] = useState(groupLocation || '')
  const navigate = useNavigate()

  const handleJoin = () => {
    if (!name.trim()) return
    const member = addMember(name.trim())
    setName('')
    setCurrentMemberId(member.id)
  }

  return (
    <section className="card">
      <h3>Lobby</h3>

      <div className="form-row">
        <input className="input" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn primary" onClick={handleJoin}>Join Group</button>
        <button className="btn" onClick={() => navigate('/preferences')}>Edit Preferences</button>
      </div>

      <div className="form-row" style={{ marginTop: 12 }}>
        <input
          className="input"
          placeholder="Group location (e.g., San Diego)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button
          className="btn"
          onClick={() => setGroupLocation(location.trim())}
        >
          Set Location
        </button>
        {groupLocation && <span className="muted">Current: {groupLocation}</span>}
      </div>

      <div>
        <h4>Group Members</h4>
        <ul className="member-list">
          {groupMembers.map((m) => (
            <li key={m.id} className="member-item">
              <div>
                <div className="member-name">{m.name}</div>
                <div className="muted">
                  Budget: ${m.budget} — Dates: {m.dateRange ? `${m.dateRange.start} → ${m.dateRange.end}` : 'N/A'}
                  {m.preferredLocation ? ` — Location: ${m.preferredLocation}` : ''}
                </div>
              </div>
              <div>
                <button className="btn small" onClick={() => setCurrentMemberId(m.id)}>Set as Me</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <InviteFriends lobbyId={groupLocation || 'default'} />
    </section>
  )
}
