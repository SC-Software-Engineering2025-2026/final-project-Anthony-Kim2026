import React, { useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { TripContext } from '../contexts/TripContext'
import { useNavigate } from 'react-router-dom'

export default function Preferences() {
  const { groupMembers, currentMemberId, updateMember } = useContext(TripContext)
  const navigate = useNavigate()
  const { register, handleSubmit, reset } = useForm()

  const current = groupMembers.find((g) => g.id === currentMemberId)

  useEffect(() => {
    if (current) {
      reset({
        budget: current.budget || 0,
        startDate: current.dateRange?.start || '',
        endDate: current.dateRange?.end || '',
        preferredLocation: current.preferredLocation || '',
      })
    }
  }, [current, reset])

  const onSubmit = (data) => {
    if (!current) return alert('Select or join a member in Lobby first')
    const updated = {
      budget: Number(data.budget) || 0,
      dateRange: data.startDate && data.endDate ? { start: data.startDate, end: data.endDate } : null,
      preferredLocation: data.preferredLocation?.trim() || '',
    }
    updateMember(current.id, updated)
    navigate('/results')
  }

  return (
    <section className="card">
      <h2 className="section-title">✏️ Your Preferences</h2>
      {!current && (
        <div className="error">
          <strong>⚠️ Please join the Lobby first</strong>
          <p style={{margin: '8px 0 0 0'}}>Go to the Lobby page and add yourself to the group before setting preferences.</p>
          <button className="btn primary" onClick={() => navigate('/lobby')} style={{marginTop: '12px'}}>
            Go to Lobby
          </button>
        </div>
      )}

      {current && (
        <>
          <div className="success" style={{marginBottom: '24px'}}>
            Editing preferences for <strong>{current.name}</strong>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="prefs-form">
            <div>
              <label>💰 Maximum Budget (USD)</label>
              <p className="muted" style={{fontSize: '13px', marginTop: '4px'}}>
                Your budget is private. The app uses it to find options within the group's total range.
              </p>
              <input 
                type='number' 
                step='0.01' 
                {...register('budget')} 
                className="input"
                placeholder="e.g., 500" 
              />
            </div>

            <div>
              <label>📅 Available Dates</label>
              <p className="muted" style={{fontSize: '13px', marginTop: '4px'}}>
                The app will find dates when everyone is free.
              </p>
              <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
                <div style={{flex: 1, minWidth: '200px'}}>
                  <label style={{fontSize: '13px', fontWeight: '500'}}>Start Date</label>
                  <input type='date' {...register('startDate')} className="input" />
                </div>
                <div style={{flex: 1, minWidth: '200px'}}>
                  <label style={{fontSize: '13px', fontWeight: '500'}}>End Date</label>
                  <input type='date' {...register('endDate')} className="input" />
                </div>
              </div>
            </div>

            <div>
              <label>📍 Preferred Location (Optional)</label>
              <p className="muted" style={{fontSize: '13px', marginTop: '4px'}}>
                If most people prefer the same place, that location wins.
              </p>
              <input 
                type='text' 
                {...register('preferredLocation')} 
                className="input" 
                placeholder="e.g., Mammoth, CA" 
              />
            </div>

            <button className="btn primary" type='submit' style={{padding: '14px', fontSize: '16px', fontWeight: '700'}}>
              Save Preferences & View Results →
            </button>
            <button 
              className="btn" 
              type='button' 
              onClick={() => navigate('/lobby')}
              style={{padding: '12px'}}
            >
              ← Back to Lobby
            </button>
          </form>
        </>
      )}
    </section>
  )
}
