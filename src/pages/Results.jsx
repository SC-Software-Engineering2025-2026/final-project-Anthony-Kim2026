import React, { useContext, useEffect, useMemo, useState } from 'react'
import { TripContext } from '../contexts/TripContext'
import { findDateOverlap, calculateTotalBudget } from '../utils/dateUtils'

const pickGroupLocation = (members, fallback) => {
  const counts = new Map()
  members
    .map((m) => m.preferredLocation?.trim())
    .filter(Boolean)
    .forEach((loc) => counts.set(loc, (counts.get(loc) || 0) + 1))

  if (counts.size === 0) return fallback

  let best = null
  let bestCount = -1
  for (const [loc, count] of counts.entries()) {
    if (count > bestCount) {
      best = loc
      bestCount = count
    }
  }
  return best || fallback
}

export default function Results() {
  const { groupMembers, groupLocation } = useContext(TripContext)
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(false)
  const [photos, setPhotos] = useState([])
  const [photosLoading, setPhotosLoading] = useState(false)
  const [error, setError] = useState('')

  const overlap = findDateOverlap(groupMembers.map((g) => g.dateRange).filter(Boolean))
  const totalBudget = calculateTotalBudget(groupMembers)
  const chosenLocation = useMemo(
    () =>
      pickGroupLocation(
        groupMembers,
        groupLocation || import.meta.env.VITE_DEFAULT_LOCATION || 'Mammoth'
      ),
    [groupMembers, groupLocation]
  )

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true)
      setError('')
      try {
        // Fetch hotels from the free proxy
        const apiUrl = import.meta.env.VITE_SEARCH_API || '/api/searchHotels'
        const params = new URLSearchParams({ location: chosenLocation, price_level: '' })
        const res = await fetch(`${apiUrl}?${params.toString()}`)
        if (res.ok) {
          const data = await res.json()
          if (Array.isArray(data?.hotels)) {
            setHotels(data.hotels)
          } else {
            setHotels(data.businesses || data || [])
          }
        } else {
          setHotels([])
          setError('Failed to load hotels for this location.')
        }
      } catch (err) {
        console.error(err)
        setHotels([])
        setError('Failed to load hotels for this location.')
      } finally {
        setLoading(false)
      }
    }

    fetchHotels()
  }, [chosenLocation])

  useEffect(() => {
    const fetchPhotos = async () => {
      setPhotosLoading(true)
      try {
        const photoApi = import.meta.env.VITE_PHOTO_API || '/api/locationPhotos'
        const params = new URLSearchParams({ location: chosenLocation })
        const res = await fetch(`${photoApi}?${params.toString()}`)
        if (res.ok) {
          const data = await res.json()
          setPhotos(Array.isArray(data?.photos) ? data.photos : [])
        } else {
          setPhotos([])
        }
      } catch (err) {
        console.error(err)
        setPhotos([])
      } finally {
        setPhotosLoading(false)
      }
    }

    fetchPhotos()
  }, [chosenLocation])

  return (
    <section className="card">
      <h3>Results</h3>

      <div className="results-meta">
        <div><strong>Group Size:</strong> {groupMembers.length}</div>
        <div><strong>Total Budget:</strong> ${totalBudget}</div>
        <div><strong>Date Overlap:</strong> {overlap ? `${overlap.start} → ${overlap.end}` : 'No common availability'}</div>
        <div><strong>Location:</strong> {chosenLocation || 'N/A'}</div>
      </div>

      <h4>Recommended Hotels</h4>
      {loading && <div className="loading">Loading suggestions...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && (
        <div className="grid">
          {hotels.map((h, i) => (
            <div key={i} className="hotel-card">
              <img src={h.image_url || 'https://via.placeholder.com/80'} alt={h.name} />
              <div>
                <div className="hotel-name">{h.name}</div>
                <div className="muted">
                  {h.address ? h.address : 'Address unavailable'}
                  {h.price ? ` • $${h.price}` : ''}
                  {h.rating ? ` • Rating: ${h.rating}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h4>Area Photos</h4>
      {photosLoading && <div className="loading">Loading photos...</div>}
      {!photosLoading && photos.length === 0 && (
        <div className="muted">No photos found for this location.</div>
      )}
      {!photosLoading && photos.length > 0 && (
        <div className="photo-grid">
          {photos.map((p) => (
            <div key={p.pageId} className="photo-card">
              <img src={p.imageUrl} alt={p.title} />
              <div className="photo-title">{p.title}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
