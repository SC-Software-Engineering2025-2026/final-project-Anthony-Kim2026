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
      <h3>Preferences</h3>
      {!current && <p className="error">Please join the Lobby and set yourself as current first.</p>}

      <form onSubmit={handleSubmit(onSubmit)} className="prefs-form">
        <label>Max Budget</label>
        <input type='number' step='0.01' {...register('budget')} className="input" />

        <label>Available Dates</label>
        <input type='date' {...register('startDate')} className="input" />
        <input type='date' {...register('endDate')} className="input" />

        <label>Preferred Location</label>
        <input type='text' {...register('preferredLocation')} className="input" placeholder="e.g., Los Angeles" />

        <button className="btn primary" type='submit'>Save & View Results</button>
      </form>
    </section>
  )
}
