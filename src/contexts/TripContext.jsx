import React, { createContext, useState } from 'react'

export const TripContext = createContext(null)

export const TripProvider = ({ children }) => {
  const [groupMembers, setGroupMembers] = useState([])
  const [currentMemberId, setCurrentMemberId] = useState(null)
  const [groupLocation, setGroupLocation] = useState('')

  const addMember = (name) => {
    const member = {
      id: Date.now().toString(),
      name: name || `Guest-${Date.now()}`,
      budget: 0,
      dateRange: null,
    }
    setGroupMembers((s) => [...s, member])
    setCurrentMemberId(member.id)
    return member
  }

  const updateMember = (id, data) => {
    setGroupMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...data } : m)))
  }

  return (
    <TripContext.Provider
      value={{
        groupMembers,
        addMember,
        updateMember,
        currentMemberId,
        setCurrentMemberId,
        groupLocation,
        setGroupLocation,
      }}
    >
      {children}
    </TripContext.Provider>
  )
}
