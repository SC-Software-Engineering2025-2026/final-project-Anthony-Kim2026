import React from 'react'
import { useAuth } from '../auth/AuthProvider'

export default function UserProfile() {
  const { user, signOut } = useAuth() || {}

  if (!user) return <div className="card">Not signed in</div>

  return (
    <div className="card">
      <h3>Your Profile</h3>
      <img src={user.photoURL} alt={user.displayName} style={{width:80,height:80,borderRadius:40}} />
      <div><strong>{user.displayName}</strong></div>
      <div className="muted">{user.email}</div>
      <button className="btn" onClick={signOut} style={{marginTop:12}}>Sign out</button>
    </div>
  )
}
