import React, { useContext, useEffect, useMemo, useState } from 'react'
import { TripContext } from '../contexts/TripContext'
import { findDateOverlap, calculateTotalBudget } from '../utils/dateUtils'
import { useNavigate } from 'react-router-dom'
import TripSummary from '../components/TripSummary'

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
  const { 
    groupMembers, 
    groupLocation, 
    currentMemberId, 
    castVote, 
    getVoteTally, 
    getUserVote 
  } = useContext(TripContext)
  const navigate = useNavigate()
  const [hotels, setHotels] = useState([])
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(false)
  const [restaurantsLoading, setRestaurantsLoading] = useState(false)
  const [photos, setPhotos] = useState([])
  const [photosLoading, setPhotosLoading] = useState(false)
  const [error, setError] = useState('')
  const [restaurantsError, setRestaurantsError] = useState('')
  const [activeTab, setActiveTab] = useState('hotels')
  const [showSummary, setShowSummary] = useState(false)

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
    const fetchRestaurants = async () => {
      setRestaurantsLoading(true)
      setRestaurantsError('')
      try {
        const apiUrl = import.meta.env.VITE_SEARCH_API || '/api/searchHotels'
        const restaurantUrl = apiUrl.replace('searchHotels', 'searchRestaurants')
        const params = new URLSearchParams({ location: chosenLocation })
        const res = await fetch(`${restaurantUrl}?${params.toString()}`)
        if (res.ok) {
          const data = await res.json()
          setRestaurants(data.businesses || data || [])
        } else {
          setRestaurants([])
          setRestaurantsError('Failed to load restaurants.')
        }
      } catch (err) {
        console.error(err)
        setRestaurants([])
        setRestaurantsError('Failed to load restaurants.')
      } finally {
        setRestaurantsLoading(false)
      }
    }

    fetchRestaurants()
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

  const handleVote = (itemId, vote, type = 'hotel') => {
    if (!currentMemberId) {
      alert('Please join the lobby and set yourself as current first!')
      return
    }
    castVote(itemId, currentMemberId, vote, type)
  }

  const getWinners = () => {
    const hotelTallies = hotels.map(h => ({
      ...h,
      tally: getVoteTally(h.id || h.name, 'hotel')
    }))
    const restaurantTallies = restaurants.map(r => ({
      ...r,
      tally: getVoteTally(r.id || r.name, 'restaurant')
    }))

    const topHotel = hotelTallies
      .filter(h => h.tally.yes > 0)
      .sort((a, b) => b.tally.yes - a.tally.yes)[0]
    
    const topRestaurants = restaurantTallies
      .filter(r => r.tally.yes > 0)
      .sort((a, b) => b.tally.yes - a.tally.yes)
      .slice(0, 3)

    return { topHotel, topRestaurants }
  }

  const { topHotel, topRestaurants } = getWinners()

  return (
    <section className="card">
      <h2 className="section-title">🎯 Results & Voting</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{groupMembers.length}</div>
          <div className="stat-label">Group Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${totalBudget}</div>
          <div className="stat-label">Total Budget</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{overlap ? '✓' : '✗'}</div>
          <div className="stat-label">
            {overlap ? `${overlap.start} → ${overlap.end}` : 'No Overlap'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">📍</div>
          <div className="stat-label">{chosenLocation || 'No Location'}</div>
        </div>
      </div>

      {!currentMemberId && (
        <div className="error">
          You need to join the lobby and set yourself as current before you can vote!
          <button className="btn primary" onClick={() => navigate('/lobby')} style={{marginLeft: '12px'}}>
            Go to Lobby
          </button>
        </div>
      )}

      {topHotel || topRestaurants.length > 0 ? (
        <button 
          className="btn success" 
          onClick={() => setShowSummary(!showSummary)}
          style={{width: '100%', padding: '16px', fontSize: '18px', fontWeight: '700', marginTop: '20px'}}
        >
          {showSummary ? '← Back to Voting' : '🏆 View Trip Summary'}
        </button>
      ) : null}

      {showSummary ? (
        <TripSummary 
          topHotel={topHotel}
          topRestaurants={topRestaurants}
          totalBudget={totalBudget}
          groupSize={groupMembers.length}
          overlap={overlap}
        />
      ) : (
        <>
          <div className="tab-container">
            <button 
              className={`tab ${activeTab === 'hotels' ? 'active' : ''}`}
              onClick={() => setActiveTab('hotels')}
            >
              🏨 Hotels ({hotels.length})
            </button>
            <button 
              className={`tab ${activeTab === 'restaurants' ? 'active' : ''}`}
              onClick={() => setActiveTab('restaurants')}
            >
              🍽️ Restaurants ({restaurants.length})
            </button>
            <button 
              className={`tab ${activeTab === 'photos' ? 'active' : ''}`}
              onClick={() => setActiveTab('photos')}
            >
              📸 Area Photos ({photos.length})
            </button>
          </div>

          {activeTab === 'hotels' && (
            <>
              {loading && <div className="loading">Loading hotel suggestions...</div>}
              {error && <div className="error">{error}</div>}

              {!loading && hotels.length === 0 && !error && (
                <div className="muted" style={{textAlign: 'center', padding: '40px'}}>
                  No hotels found. Try setting a different location.
                </div>
              )}

              {!loading && (
                <div className="grid">
                  {hotels.map((h, i) => {
                    const itemId = h.id || h.name
                    const tally = getVoteTally(itemId, 'hotel')
                    const userVote = getUserVote(itemId, currentMemberId, 'hotel')
                    
                    return (
                      <div key={i} className="hotel-card">
                        <img src={h.image_url || 'https://via.placeholder.com/300x180?text=No+Image'} alt={h.name} />
                        <div className="hotel-name">{h.name}</div>
                        <div className="hotel-info">
                          📍 {h.location?.address1 || 'Address unavailable'}
                          {h.price && <><br/>💵 Price: {h.price}</>}
                          {h.rating && <><br/>⭐ Rating: {h.rating}/5</>}
                        </div>
                        <div className="vote-section">
                          <button 
                            className={`btn small ${userVote === 'yes' ? 'success' : ''}`}
                            onClick={() => handleVote(itemId, userVote === 'yes' ? null : 'yes', 'hotel')}
                            disabled={!currentMemberId}
                          >
                            👍 Yes
                          </button>
                          <button 
                            className={`btn small ${userVote === 'no' ? 'danger' : ''}`}
                            onClick={() => handleVote(itemId, userVote === 'no' ? null : 'no', 'hotel')}
                            disabled={!currentMemberId}
                          >
                            👎 No
                          </button>
                          <span className="vote-count">
                            ✓ {tally.yes} | ✗ {tally.no}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'restaurants' && (
            <>
              {restaurantsLoading && <div className="loading">Loading restaurant suggestions...</div>}
              {restaurantsError && <div className="error">{restaurantsError}</div>}

              {!restaurantsLoading && restaurants.length === 0 && !restaurantsError && (
                <div className="muted" style={{textAlign: 'center', padding: '40px'}}>
                  No restaurants found. Try setting a different location.
                </div>
              )}

              {!restaurantsLoading && (
                <div className="grid">
                  {restaurants.map((r, i) => {
                    const itemId = r.id || r.name
                    const tally = getVoteTally(itemId, 'restaurant')
                    const userVote = getUserVote(itemId, currentMemberId, 'restaurant')
                    
                    return (
                      <div key={i} className="hotel-card">
                        <img src={r.image_url || 'https://via.placeholder.com/300x180?text=No+Image'} alt={r.name} />
                        <div className="hotel-name">{r.name}</div>
                        <div className="hotel-info">
                          📍 {r.location?.address1 || 'Address unavailable'}
                          {r.price && <><br/>💵 Price: {r.price}</>}
                          {r.rating && <><br/>⭐ Rating: {r.rating}/5</>}
                          {r.categories && r.categories.length > 0 && (
                            <><br/>🍴 {r.categories.map(c => c.title).join(', ')}</>
                          )}
                        </div>
                        <div className="vote-section">
                          <button 
                            className={`btn small ${userVote === 'yes' ? 'success' : ''}`}
                            onClick={() => handleVote(itemId, userVote === 'yes' ? null : 'yes', 'restaurant')}
                            disabled={!currentMemberId}
                          >
                            👍 Yes
                          </button>
                          <button 
                            className={`btn small ${userVote === 'no' ? 'danger' : ''}`}
                            onClick={() => handleVote(itemId, userVote === 'no' ? null : 'no', 'restaurant')}
                            disabled={!currentMemberId}
                          >
                            👎 No
                          </button>
                          <span className="vote-count">
                            ✓ {tally.yes} | ✗ {tally.no}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'photos' && (
            <>
              {photosLoading && <div className="loading">Loading area photos...</div>}
              {!photosLoading && photos.length === 0 && (
                <div className="muted" style={{textAlign: 'center', padding: '40px'}}>
                  No photos found for this location.
                </div>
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
            </>
          )}
        </>
      )}
    </section>
  )
}
