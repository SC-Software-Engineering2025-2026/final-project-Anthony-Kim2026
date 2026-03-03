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
    if (!email.trim()) return
    setStatus('sending')
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
        to_email: email,
        inviter_name: user?.displayName || 'A friend',
        lobby_link: `${window.location.origin}/lobby?invite=${lobbyId}`,
      }, import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
      setStatus('sent')
      setEmail('')
      setTimeout(() => setStatus(null), 3000)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const lobbyLink = `${window.location.origin}/lobby?invite=${lobbyId}`

  return (
    <div className="card" style={{marginTop: '30px', background: 'linear-gradient(135deg, #fce7f3, #e9d5ff)'}}>
      <h3 className="section-title">📧 Invite Friends</h3>
      <p className="muted" style={{marginBottom: '16px'}}>
        Share this link with friends so they can join your trip!
      </p>
      
      <div style={{
        padding: '12px',
        background: 'white',
        borderRadius: '8px',
        border: '2px dashed var(--accent)',
        marginBottom: '20px',
        display: 'flex',
        gap: '10px',
        alignItems: 'center'
      }}>
        <input 
          type="text" 
          value={lobbyLink} 
          readOnly 
          style={{
            flex: 1,
            border: 'none',
            background: 'transparent',
            fontSize: '14px',
            color: 'var(--muted)'
          }}
        />
        <button 
          className="btn small primary"
          onClick={() => {
            navigator.clipboard.writeText(lobbyLink)
            alert('Link copied to clipboard!')
          }}
        >
          📋 Copy
        </button>
      </div>

      {!emailEnabled && (
        <div style={{
          padding: '16px',
          background: 'rgba(245, 158, 11, 0.1)',
          borderRadius: '8px',
          border: '2px solid var(--warning)',
          color: '#92400e'
        }}>
          <strong>⚠️ Email invites not configured</strong>
          <p style={{margin: '4px 0 0 0', fontSize: '14px'}}>
            Set VITE_EMAILJS_* environment variables to enable email invitations.
          </p>
        </div>
      )}

      {emailEnabled && (
        <>
          <h4 style={{marginBottom: '12px'}}>Or send via email:</h4>
          <form onSubmit={handleSend} className="form-row">
            <input 
              className="input" 
              type="email"
              placeholder="friend@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
            <button className="btn primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? '📤 Sending...' : '📧 Send Invite'}
            </button>
          </form>
        </>
      )}

      {status === 'sent' && (
        <div className="success" style={{marginTop: '12px'}}>
          ✓ Invitation sent successfully!
        </div>
      )}
      {status === 'error' && (
        <div className="error" style={{marginTop: '12px'}}>
          ✗ Failed to send invitation. Please try again.
        </div>
      )}
    </div>
  )
}
