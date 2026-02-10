import React, { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useAuth } from '../auth/AuthProvider'

export default function InviteFriends({ lobbyId }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)
  const { user } = useAuth() || {}
  const emailEnabled = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  )

  const handleSend = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
        to_email: email,
        inviter_name: user?.displayName || 'A friend',
        lobby_link: `${window.location.origin}/lobby?invite=${lobbyId}`,
      }, import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div className="card">
      <h4>Invite a friend</h4>
      {!emailEnabled && (
        <div className="muted">Email is disabled until VITE_EMAILJS_* env vars are set.</div>
      )}
      {emailEnabled && (
        <form onSubmit={handleSend} className="prefs-form">
          <input className="input" placeholder="Friend's email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn primary" type="submit">Send Invite</button>
        </form>
      )}
      {status === 'sending' && <div className="muted">Sending…</div>}
      {status === 'sent' && <div>Invitation sent!</div>}
      {status === 'error' && <div className="error">Failed to send</div>}
    </div>
  )
}
