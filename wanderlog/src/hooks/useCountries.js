import { useState, useEffect } from 'react'

const FIELDS = 'name,flags,cca3,capital,region,subregion,population,area,languages,currencies,borders,continents,timezones,tld'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cached = sessionStorage.getItem('wanderlog_countries')
    if (cached) {
      try {
        setCountries(JSON.parse(cached))
        setLoading(false)
        return
      } catch {}
    }

    fetch(`https://restcountries.com/v3.1/all?fields=${FIELDS}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch countries')
        return res.json()
      })
      .then(data => {
        const sorted = data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
        )
        sessionStorage.setItem('wanderlog_countries', JSON.stringify(sorted))
        setCountries(sorted)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { countries, loading, error }
}
