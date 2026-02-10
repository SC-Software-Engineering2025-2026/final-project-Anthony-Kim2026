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
      alert('Failed to sign in')
    }
  }

  if (auth?.authEnabled === false) {
    return (
      <div className="card">
        <h3>Auth not configured</h3>
        <p className="muted">Set VITE_FIREBASE_* env vars to enable Google sign-in.</p>
        <button className="btn primary" onClick={() => navigate('/')}>Continue</button>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>Sign in</h3>
      <p>Sign in with your Google account to continue.</p>
      <button className="btn primary" onClick={handleGoogle}>Sign in with Google</button>
    </div>
  )
}
