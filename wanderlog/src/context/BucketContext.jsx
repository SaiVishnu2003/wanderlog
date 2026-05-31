import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const BucketContext = createContext(null)

export function BucketProvider({ children }) {
  const { user } = useAuth()

  const storageKey = user ? `wanderlog_bucket_${user.email}` : null
  const visitedKey = user ? `wanderlog_visited_${user.email}` : null

  const [bucketList, setBucketList] = useState([])
  const [visitedList, setVisitedList] = useState([])

  // Load on user change
  useEffect(() => {
    if (!storageKey) { setBucketList([]); setVisitedList([]); return }
    try {
      const b = localStorage.getItem(storageKey)
      const v = localStorage.getItem(visitedKey)
      setBucketList(b ? JSON.parse(b) : [])
      setVisitedList(v ? JSON.parse(v) : [])
    } catch { setBucketList([]); setVisitedList([]) }
  }, [storageKey, visitedKey])

  // Persist bucket list
  useEffect(() => {
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(bucketList))
  }, [bucketList, storageKey])

  // Persist visited list
  useEffect(() => {
    if (visitedKey) localStorage.setItem(visitedKey, JSON.stringify(visitedList))
  }, [visitedList, visitedKey])

  const addToBucket = (country) => {
    setBucketList(prev =>
      prev.find(c => c.cca3 === country.cca3) ? prev : [...prev, country]
    )
  }

  const removeFromBucket = (cca3) => {
    setBucketList(prev => prev.filter(c => c.cca3 !== cca3))
  }

  const addToVisited = (country) => {
    setVisitedList(prev =>
      prev.find(c => c.cca3 === country.cca3) ? prev : [...prev, country]
    )
    // Remove from bucket if it's there
    removeFromBucket(country.cca3)
  }

  const removeFromVisited = (cca3) => {
    setVisitedList(prev => prev.filter(c => c.cca3 !== cca3))
  }

  const isInBucket = (cca3) => bucketList.some(c => c.cca3 === cca3)
  const isVisited = (cca3) => visitedList.some(c => c.cca3 === cca3)

  return (
    <BucketContext.Provider value={{
      bucketList, visitedList,
      addToBucket, removeFromBucket,
      addToVisited, removeFromVisited,
      isInBucket, isVisited,
    }}>
      {children}
    </BucketContext.Provider>
  )
}

export const useBucket = () => useContext(BucketContext)
