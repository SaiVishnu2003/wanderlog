import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCountries } from '../hooks/useCountries'
import { useBucket } from '../context/BucketContext'

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic']

function fmt(num) {
  if (!num) return 'N/A'
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B'
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M'
  if (num >= 1_000) return (num / 1_000).toFixed(0) + 'K'
  return num.toString()
}

export default function ExplorePage() {
  const { countries, loading, error } = useCountries()
  const { isInBucket, isVisited } = useBucket()
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    let list = countries
    if (region) list = list.filter(c => c.region === region)
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(c =>
        c.name.common.toLowerCase().includes(q) ||
        c.name.official?.toLowerCase().includes(q) ||
        c.capital?.[0]?.toLowerCase().includes(q) ||
        c.region?.toLowerCase().includes(q)
      )
    }
    return list
  }, [countries, search, region])

  if (loading) return (
    <div className="explore-page">
      <div className="loading-wrap">
        <div className="spinner" />
        <span>Loading countries from around the world…</span>
      </div>
    </div>
  )

  if (error) return (
    <div className="explore-page">
      <div className="error-wrap">
        <h3>Failed to load countries</h3>
        <p>{error}</p>
        <p style={{ marginTop: '8px', fontSize: '13px' }}>Check your internet connection and refresh the page.</p>
      </div>
    </div>
  )

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1>Explore the World</h1>
        <p>Discover {countries.length} countries — add them to your bucket list or mark them visited</p>
      </div>

      <div className="search-bar-wrap">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search by country, capital, or region…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={region}
          onChange={e => setRegion(e.target.value)}
        >
          <option value="">All Regions</option>
          {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="results-info">
        Showing <strong>{filtered.length}</strong> of <strong>{countries.length}</strong> countries
        {region && <> in <strong>{region}</strong></>}
        {search && <> matching "<strong>{search}</strong>"</>}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No countries found</h3>
          <p>Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="country-grid">
          {filtered.map(country => (
            <div
              key={country.cca3}
              className="country-card"
              onClick={() => navigate(`/country/${country.cca3}`)}
            >
              <img
                className="country-flag"
                src={country.flags?.svg || country.flags?.png}
                alt={`Flag of ${country.name.common}`}
                loading="lazy"
              />
              <div className="card-badges">
                {isInBucket(country.cca3) && <span className="badge badge-bucket">✈️ Bucket</span>}
                {isVisited(country.cca3) && <span className="badge badge-visited">✓ Visited</span>}
              </div>
              <div className="country-card-body">
                <div className="country-card-name">{country.name.common}</div>
                <div className="country-card-region">{country.region}{country.subregion ? ` · ${country.subregion}` : ''}</div>
                <div className="country-card-meta">
                  <span>👥 {fmt(country.population)}</span>
                  <span>🏙️ {country.capital?.[0] || '—'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
