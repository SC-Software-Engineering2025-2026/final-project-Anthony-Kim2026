import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Login() {
  const auth = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleGoogle = async () => {
    try {
      await auth.signInWithGoogle()
      navigate(from, { replace: true })
    } catch (e) {
      alert('Failed to sign in: ' + e.message)
    }
  }

  if (auth?.authEnabled === false) {
    return (
      <div className="card" style={{textAlign: 'center'}}>
        <h2 className="section-title">🔐 Authentication</h2>
        <div style={{
          padding: '24px',
          background: 'rgba(245, 158, 11, 0.1)',
          borderRadius: '12px',
          border: '2px solid var(--warning)',
          marginTop: '20px'
        }}>
          <h3 style={{margin: '0 0 12px 0', color: '#92400e'}}>⚠️ Auth Not Configured</h3>
          <p className="muted">
            Firebase authentication is not configured. Set the required environment variables to enable Google sign-in:
          </p>
          <ul style={{textAlign: 'left', color: 'var(--muted)', fontSize: '14px', marginTop: '12px'}}>
            <li>VITE_FIREBASE_API_KEY</li>
            <li>VITE_FIREBASE_AUTH_DOMAIN</li>
            <li>VITE_FIREBASE_PROJECT_ID</li>
          </ul>
        </div>
        <button className="btn primary" onClick={() => navigate('/')} style={{marginTop: '20px'}}>
          Continue Without Auth
        </button>
      </div>
    )
  }

  return (
    <div className="card" style={{maxWidth: '500px', margin: '60px auto', textAlign: 'center'}}>
      <h2 className="section-title" style={{justifyContent: 'center'}}>🔐 Sign In</h2>
      
      <div style={{
        padding: '40px',
        background: 'linear-gradient(135deg, #ede9fe, #dbeafe)',
        borderRadius: '12px',
        marginTop: '24px'
      }}>
        <div style={{fontSize: '64px', marginBottom: '20px'}}>👋</div>
        <h3 style={{margin: '0 0 12px 0'}}>Welcome to TripSync</h3>
        <p className="muted" style={{marginBottom: '24px'}}>
          Sign in with your Google account to save your trip plans and collaborate with friends.
        </p>
        <button 
          className="btn primary" 
          onClick={handleGoogle}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '16px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
        >
          <span>🔵</span> Sign in with Google
        </button>
      </div>

      <p className="muted" style={{marginTop: '20px', fontSize: '14px'}}>
        By signing in, you agree to save your trip preferences securely.
      </p>
    </div>
  )
}
