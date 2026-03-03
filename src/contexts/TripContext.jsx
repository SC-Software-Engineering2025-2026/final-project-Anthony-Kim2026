import React, { createContext, useState } from 'react'

export const TripContext = createContext(null)

export const TripProvider = ({ children }) => {
  const [groupMembers, setGroupMembers] = useState([])
  const [currentMemberId, setCurrentMemberId] = useState(null)
  const [groupLocation, setGroupLocation] = useState('')
  const [votes, setVotes] = useState({}) // { hotelId: { memberId: 'yes' | 'no' } }
  const [restaurantVotes, setRestaurantVotes] = useState({})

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

  const castVote = (itemId, memberId, vote, type = 'hotel') => {
    const setter = type === 'restaurant' ? setRestaurantVotes : setVotes
    setter((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [memberId]: vote,
      },
    }))
  }

  const getVoteTally = (itemId, type = 'hotel') => {
    const voteSet = type === 'restaurant' ? restaurantVotes : votes
    const itemVotes = voteSet[itemId] || {}
    const yes = Object.values(itemVotes).filter((v) => v === 'yes').length
    const no = Object.values(itemVotes).filter((v) => v === 'no').length
    return { yes, no, total: yes + no }
  }

  const getUserVote = (itemId, memberId, type = 'hotel') => {
    const voteSet = type === 'restaurant' ? restaurantVotes : votes
    return voteSet[itemId]?.[memberId] || null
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
        votes,
        restaurantVotes,
        castVote,
        getVoteTally,
        getUserVote,
      }}
    >
      {children}
    </TripContext.Provider>
  )
}
