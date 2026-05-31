import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBucket } from '../context/BucketContext'

function fmt(num) {
  if (!num) return 'N/A'
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B'
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M'
  return num.toLocaleString()
}

function totalPop(list) {
  return list.reduce((sum, c) => sum + (c.population || 0), 0)
}

export default function BucketListPage() {
  const { bucketList, visitedList, removeFromBucket, removeFromVisited, addToVisited } = useBucket()
  const [tab, setTab] = useState('bucket')
  const navigate = useNavigate()

  const bucketPop = totalPop(bucketList)
  const visitedPop = totalPop(visitedList)
  const totalCountries = 195
  const visitedPercent = ((visitedList.length / totalCountries) * 100).toFixed(1)

  return (
    <div className="bucketlist-page">
      <div className="bucketlist-header">
        <h1>My Travel Journal</h1>
        <p>Track where you want to go and where you've been</p>
      </div>

      {(bucketList.length + visitedList.length) > 0 && (
        <div className="coverage-banner">
          <div className="coverage-stat">
            <div className="coverage-num">{visitedList.length}</div>
            <div className="coverage-label">Countries Visited</div>
          </div>
          <div className="coverage-stat">
            <div className="coverage-num">{bucketList.length}</div>
            <div className="coverage-label">On Bucket List</div>
          </div>
          <div className="coverage-stat">
            <div className="coverage-num">{visitedPercent}%</div>
            <div className="coverage-label">World Coverage</div>
          </div>
          <div className="coverage-stat">
            <div className="coverage-num">{fmt(visitedPop)}</div>
            <div className="coverage-label">People in Visited</div>
          </div>
          <div className="coverage-stat">
            <div className="coverage-num">{fmt(bucketPop)}</div>
            <div className="coverage-label">People in Bucket List</div>
          </div>
        </div>
      )}

      <div className="bucketlist-tabs">
        <button
          className={`bucketlist-tab ${tab === 'bucket' ? 'active' : ''}`}
          onClick={() => setTab('bucket')}
        >
          ✈️ Bucket List
          {bucketList.length > 0 && <span className="tab-count">{bucketList.length}</span>}
        </button>
        <button
          className={`bucketlist-tab ${tab === 'visited' ? 'active' : ''}`}
          onClick={() => setTab('visited')}
        >
          ✓ Visited
          {visitedList.length > 0 && <span className="tab-count-green">{visitedList.length}</span>}
        </button>
      </div>

      {tab === 'bucket' && (
        bucketList.length === 0 ? (
          <div className="empty-state">
            <h3>Your bucket list is empty</h3>
            <p>Explore countries and add places you want to visit</p>
            <button className="btn btn-primary" style={{ marginTop: '20px', width: 'auto' }} onClick={() => navigate('/explore')}>
              🌍 Explore Countries
            </button>
          </div>
        ) : (
          <div className="bucketlist-grid">
            {bucketList.map(country => (
              <div key={country.cca3} className="bucketlist-card">
                <img
                  className="bucketlist-card-flag"
                  src={country.flags?.svg || country.flags?.png}
                  alt={`Flag of ${country.name.common}`}
                />
                <div className="bucketlist-card-body">
                  <div>
                    <div className="bucketlist-card-name">{country.name.common}</div>
                    <div className="bucketlist-card-region">{country.region} · {country.capital?.[0] || '—'}</div>
                    <div style={{ fontSize: '13px', color: 'var(--muted)' }}>👥 {fmt(country.population)}</div>
                  </div>
                  <div className="bucketlist-card-actions">
                    <button
                      className="btn-mark-visited"
                      onClick={() => addToVisited(country)}
                    >
                      ✓ Mark Visited
                    </button>
                    <button
                      className="btn-remove"
                      onClick={() => removeFromBucket(country.cca3)}
                    >
                      Remove
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/country/${country.cca3}`)}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {tab === 'visited' && (
        visitedList.length === 0 ? (
          <div className="empty-state">
            <h3>No visited countries yet</h3>
            <p>Mark countries as visited from their detail page or from your bucket list</p>
            <button className="btn btn-primary" style={{ marginTop: '20px', width: 'auto' }} onClick={() => navigate('/explore')}>
              🌍 Explore Countries
            </button>
          </div>
        ) : (
          <div className="bucketlist-grid">
            {visitedList.map(country => (
              <div key={country.cca3} className="bucketlist-card">
                <img
                  className="bucketlist-card-flag"
                  src={country.flags?.svg || country.flags?.png}
                  alt={`Flag of ${country.name.common}`}
                />
                <div className="bucketlist-card-body">
                  <div>
                    <div className="bucketlist-card-name">{country.name.common}</div>
                    <div className="bucketlist-card-region">{country.region} · {country.capital?.[0] || '—'}</div>
                    <div style={{ fontSize: '13px', color: 'var(--muted)' }}>👥 {fmt(country.population)}</div>
                  </div>
                  <div className="bucketlist-card-actions">
                    <button
                      className="btn-remove"
                      onClick={() => removeFromVisited(country.cca3)}
                    >
                      Remove
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/country/${country.cca3}`)}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  )
}
