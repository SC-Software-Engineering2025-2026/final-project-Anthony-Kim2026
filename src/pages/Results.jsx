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
    const fetchHotels = async () => {
      setLoading(true)
      try {
        // If a backend proxy exists, call it; otherwise fall back to mock
        const apiUrl = import.meta.env.VITE_SEARCH_API || '/api/searchHotels'
        const params = new URLSearchParams({ location: import.meta.env.VITE_DEFAULT_LOCATION || 'Mammoth', price_level: '' })
        const res = await fetch(`${apiUrl}?${params.toString()}`)
        if (res.ok) {
          const data = await res.json()
          // support both Yelp and mock shapes
          setHotels(data.businesses || data || [])
        } else {
          const mock = await mockYelpService()
          setHotels(mock)
        }
      } catch (err) {
        console.error(err)
        const mock = await mockYelpService()
        setHotels(mock)
      } finally {
        setLoading(false)
      }
    }

    fetchHotels()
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
