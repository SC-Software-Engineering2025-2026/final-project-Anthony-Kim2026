import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <h1 className="hero-title">Plan Trips with Friends — Effortlessly</h1>
        <p className="hero-subtitle">
          Stop the messy group chats. Collect budgets, find availability, and vote on hotels & restaurants — all in one place.
        </p>
        <div className="hero-buttons">
          <Link className="button" to="/lobby">Create a Trip</Link>
          <Link className="button" to="/login" style={{background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', border: '2px solid white'}}>
            Sign In
          </Link>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Why Use TripSync?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3 className="feature-title">Group Collaboration</h3>
            <p className="feature-desc">Everyone joins one place. No more scattered texts and forgotten details.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3 className="feature-title">Smart Budgeting</h3>
            <p className="feature-desc">Private budget inputs that auto-calculate total spending power.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3 className="feature-title">Date Matching</h3>
            <p className="feature-desc">Automatically finds when everyone is available.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏨</div>
            <h3 className="feature-title">Real Recommendations</h3>
            <p className="feature-desc">Powered by Yelp API to suggest hotels and restaurants that fit your budget.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🗳️</div>
            <h3 className="feature-title">Democratic Voting</h3>
            <p className="feature-desc">Everyone votes Yes or No. The winner is decided by the group.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Trip Dashboard</h3>
            <p className="feature-desc">See your final itinerary with costs per person, all beautifully organized.</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">How It Works</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px'}}>
          <div style={{display: 'flex', gap: '16px', alignItems: 'start'}}>
            <div style={{
              minWidth: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>1</div>
            <div>
              <h3 style={{margin: '0 0 8px 0'}}>Create a Lobby</h3>
              <p className="muted">Start a new trip and invite friends via email or shareable link.</p>
            </div>
          </div>
          <div style={{display: 'flex', gap: '16px', alignItems: 'start'}}>
            <div style={{
              minWidth: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>2</div>
            <div>
              <h3 style={{margin: '0 0 8px 0'}}>Everyone Shares Preferences</h3>
              <p className="muted">Each person privately submits their budget and available dates.</p>
            </div>
          </div>
          <div style={{display: 'flex', gap: '16px', alignItems: 'start'}}>
            <div style={{
              minWidth: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>3</div>
            <div>
              <h3 style={{margin: '0 0 8px 0'}}>Get Smart Recommendations</h3>
              <p className="muted">The app calculates overlapping dates and searches real hotels & restaurants that fit your budget.</p>
            </div>
          </div>
          <div style={{display: 'flex', gap: '16px', alignItems: 'start'}}>
            <div style={{
              minWidth: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>4</div>
            <div>
              <h3 style={{margin: '0 0 8px 0'}}>Vote & Finalize</h3>
              <p className="muted">Everyone votes on the options, and the app generates your final trip summary.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
