import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="card">
      <h2>Plan trips with friends — easily</h2>
      <p className="muted">Create a group, collect budgets and availability, and find options that work for everyone.</p>
      <Link className="button" to="/lobby">Go to Lobby</Link>
    </section>
  )
}
