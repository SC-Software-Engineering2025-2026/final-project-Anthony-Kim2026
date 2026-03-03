import React from 'react'

export default function TripSummary({ topHotel, topRestaurants, totalBudget, groupSize, overlap }) {
  return (
    <div className="summary-section" style={{marginTop: '20px'}}>
      <h2 className="summary-title">🎉 Your Trip Summary</h2>
      
      {topHotel && (
        <>
          <h3 style={{color: '#78350f', marginBottom: '12px'}}>🏨 Winning Hotel</h3>
          <div style={{background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px'}}>
            <div style={{display: 'flex', gap: '16px', alignItems: 'start', flexWrap: 'wrap'}}>
              {topHotel.image_url && (
                <img 
                  src={topHotel.image_url} 
                  alt={topHotel.name}
                  style={{width: '120px', height: '120px', objectFit: 'cover', borderRadius: '10px', boxShadow: 'var(--shadow-md)'}}
                />
              )}
              <div style={{flex: 1, minWidth: '200px'}}>
                <h3 style={{margin: '0 0 8px 0', fontSize: '22px'}}>{topHotel.name}</h3>
                <p className="muted" style={{margin: '4px 0', fontSize: '14px'}}>
                  📍 {topHotel.location?.address1 || 'Address unavailable'}
                </p>
                {topHotel.price && <p style={{margin: '6px 0', fontWeight: '600'}}>💵 Price: {topHotel.price}</p>}
                {topHotel.rating && <p style={{margin: '6px 0', fontWeight: '600'}}>⭐ Rating: {topHotel.rating}/5</p>}
                <div style={{marginTop: '12px'}}>
                  <span className="winner-badge">🏆 Winner with {topHotel.tally.yes} votes</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {!topHotel && (
        <div style={{background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px', textAlign: 'center'}}>
          <p className="muted">No hotel has been voted on yet. Start voting to see winners!</p>
        </div>
      )}

      {topRestaurants.length > 0 && (
        <>
          <h3 style={{color: '#78350f', marginBottom: '12px'}}>🍽️ Top Restaurants</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px'}}>
            {topRestaurants.map((r, idx) => (
              <div key={idx} style={{background: 'white', padding: '16px', borderRadius: '10px', border: '2px solid #fbbf24'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '12px'}}>
                  <div style={{flex: 1}}>
                    <h4 style={{margin: '0 0 6px 0', fontSize: '18px'}}>
                      {idx === 0 && '🥇'} {idx === 1 && '🥈'} {idx === 2 && '🥉'} {r.name}
                    </h4>
                    <p className="muted" style={{fontSize: '13px', margin: '4px 0'}}>
                      📍 {r.location?.address1 || 'Address unavailable'}
                    </p>
                    {r.price && <p style={{margin: '4px 0', fontSize: '14px', fontWeight: '600'}}>💵 {r.price}</p>}
                    {r.categories && r.categories.length > 0 && (
                      <p style={{margin: '4px 0', fontSize: '13px', color: 'var(--muted)'}}>
                        🍴 {r.categories.map(c => c.title).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="badge success" style={{fontSize: '14px', padding: '6px 12px'}}>✓ {r.tally.yes} votes</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {topRestaurants.length === 0 && (
        <div style={{background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px', textAlign: 'center'}}>
          <p className="muted">No restaurants have been voted on yet. Browse the restaurants tab and start voting!</p>
        </div>
      )}

      <div style={{background: 'white', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-md)'}}>
        <h3 style={{margin: '0 0 20px 0', color: '#78350f', fontSize: '20px'}}>💰 Cost Breakdown</h3>
        {groupSize > 0 ? (
          <>
            <div className="summary-item" style={{padding: '14px 0', fontSize: '16px'}}>
              <span>Total Group Budget:</span>
              <strong style={{fontSize: '20px', color: 'var(--accent)'}}>${totalBudget}</strong>
            </div>
            <div className="summary-item" style={{padding: '14px 0', fontSize: '16px'}}>
              <span>Number of People:</span>
              <strong>{groupSize}</strong>
            </div>
            <div className="summary-item" style={{fontSize: '18px', background: 'rgba(6, 182, 212, 0.1)', margin: '12px -12px -12px -12px', padding: '16px 12px', borderRadius: '0 0 10px 10px'}}>
              <span>Cost Per Person:</span>
              <strong style={{fontSize: '24px', color: 'var(--accent)'}}>${(totalBudget / groupSize).toFixed(2)}</strong>
            </div>
          </>
        ) : (
          <div className="muted" style={{textAlign: 'center'}}>Add group members to calculate costs</div>
        )}
        
        {overlap && (
          <div style={{marginTop: '20px', padding: '16px', background: 'linear-gradient(135deg, #ede9fe, #dbeafe)', borderRadius: '8px'}}>
            <div className="summary-item" style={{border: 'none'}}>
              <span>📅 Trip Dates:</span>
              <strong>{overlap.start} to {overlap.end}</strong>
            </div>
          </div>
        )}

        {!overlap && (
          <div style={{marginTop: '20px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', border: '2px solid var(--danger)'}}>
            <strong style={{color: 'var(--danger)'}}>⚠️ No overlapping dates found</strong>
            <p style={{margin: '8px 0 0 0', fontSize: '14px', color: 'var(--muted)'}}>
              Make sure all group members have set their available dates in Preferences.
            </p>
          </div>
        )}
      </div>

      <div style={{marginTop: '20px', padding: '16px', background: 'white', borderRadius: '10px', textAlign: 'center'}}>
        <p style={{margin: 0, color: 'var(--muted)', fontSize: '14px'}}>
          🎊 Ready to book your trip? Share this summary with your group!
        </p>
      </div>
    </div>
  )
}
