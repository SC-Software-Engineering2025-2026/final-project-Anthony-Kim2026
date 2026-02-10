import React, { createContext, useContext, useEffect, useState } from 'react'
import { initializeApp, getApp, getApps } from 'firebase/app'
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut as fbSignOut, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
}

const authEnabled = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId
)

let auth = null
let provider = null

if (authEnabled) {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
  auth = getAuth(app)
  provider = new GoogleAuthProvider()
} else {
  console.warn('Firebase config missing: auth disabled until env vars are set.')
}

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (!auth) return
    const unsub = onAuthStateChanged(auth, (u) => setUser(u || null))
    return unsub
  }, [])

  const signInWithGoogle = async () => {
    try {
      if (!auth || !provider) {
        throw new Error('Firebase auth is not configured')
      }
      await signInWithPopup(auth, provider)
    } catch (e) {
      console.error('Google sign-in error', e)
      throw e
    }
  }

  const signOut = async () => {
    if (!auth) return
    await fbSignOut(auth)
  }

  return (
    <AuthContext.Provider value={{ user, signInWithGoogle, signOut, authEnabled }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
