import React, { useContext, useEffect, useState } from 'react'
import { TripContext } from '../contexts/TripContext'
import { findDateOverlap, calculateTotalBudget } from '../utils/dateUtils'
import { mockYelpService } from '../services/mockYelpService'

export default function Results() {
  const { groupMembers } = useContext(TripContext)
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(false)

  const overlap = findDateOverlap(groupMembers.map((g) => g.dateRange).filter(Boolean))
  const totalBudget = calculateTotalBudget(groupMembers)

  useEffect(() => {
    setLoading(true)
    mockYelpService().then((res) => {
      setHotels(res)
      setLoading(false)
    })
  }, [])

  return (
    <section className="card">
      <h3>Results</h3>

      <div className="results-meta">
        <div><strong>Group Size:</strong> {groupMembers.length}</div>
        <div><strong>Total Budget:</strong> ${totalBudget}</div>
        <div><strong>Date Overlap:</strong> {overlap ? `${overlap.start} → ${overlap.end}` : 'No common availability'}</div>
      </div>

      <h4>Recommended Hotels</h4>
      {loading && <div className="loading">Loading suggestions...</div>}

      {!loading && (
        <div className="grid">
          {hotels.map((h, i) => (
            <div key={i} className="hotel-card">
              <img src={h.image_url || 'https://via.placeholder.com/80'} alt={h.name} />
              <div>
                <div className="hotel-name">{h.name}</div>
                <div className="muted">${h.price} • Rating: {h.rating}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
