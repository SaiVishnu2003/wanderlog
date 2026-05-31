import { useParams, Link } from 'react-router-dom'
import { useCountries } from '../hooks/useCountries'
import { useBucket } from '../context/BucketContext'

function fmt(num) {
  if (!num) return 'N/A'
  return num.toLocaleString()
}

function fmtArea(num) {
  if (!num) return 'N/A'
  return num.toLocaleString() + ' km²'
}

export default function CountryDetailPage() {
  const { code } = useParams()
  const { countries, loading, error } = useCountries()
  const { addToBucket, removeFromBucket, addToVisited, removeFromVisited, isInBucket, isVisited } = useBucket()

  if (loading) return (
    <div className="detail-page">
      <div className="loading-wrap">
        <div className="spinner" />
        <span>Loading country details…</span>
      </div>
    </div>
  )

  if (error) return (
    <div className="detail-page">
      <div className="error-wrap">
        <h3>Error</h3>
        <p>{error}</p>
      </div>
    </div>
  )

  const country = countries.find(c => c.cca3 === code)

  if (!country) return (
    <div className="detail-page">
      <div className="error-wrap">
        <h3>Country not found</h3>
        <p>No country found with code "{code}"</p>
        <Link to="/explore" style={{ color: 'var(--sky)', marginTop: '12px', display: 'block' }}>← Back to Explore</Link>
      </div>
    </div>
  )

  const inBucket = isInBucket(country.cca3)
  const visited = isVisited(country.cca3)

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || '?'})`).join(', ')
    : 'N/A'

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A'

  const tlds = country.tld?.join(', ') || 'N/A'

  return (
    <div className="detail-page">
      <Link to="/explore" className="detail-back">← Back to Explore</Link>

      <div className="detail-hero">
        <img
          className="detail-flag"
          src={country.flags?.svg || country.flags?.png}
          alt={`Flag of ${country.name.common}`}
        />

        <div className="detail-info">
          <h1>{country.name.common}</h1>
          <div className="detail-official">{country.name.official}</div>

          <div className="detail-actions">
            <button
              className={`btn-bucket ${inBucket ? 'active' : ''}`}
              onClick={() => inBucket ? removeFromBucket(country.cca3) : addToBucket(country)}
              disabled={visited}
              title={visited ? 'Already marked as visited' : ''}
            >
              ✈️ {inBucket ? 'In Bucket List' : 'Add to Bucket List'}
            </button>
            <button
              className={`btn-visited ${visited ? 'active' : ''}`}
              onClick={() => visited ? removeFromVisited(country.cca3) : addToVisited(country)}
            >
              ✓ {visited ? 'Visited!' : 'Mark as Visited'}
            </button>
          </div>

          <div className="detail-stats">
            <div className="detail-stat">
              <div className="detail-stat-label">Capital</div>
              <div className="detail-stat-value">{country.capital?.[0] || 'N/A'}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Region</div>
              <div className="detail-stat-value">{country.region}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Population</div>
              <div className="detail-stat-value">{fmt(country.population)}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Area</div>
              <div className="detail-stat-value">{fmtArea(country.area)}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Currency</div>
              <div className="detail-stat-value" style={{ fontSize: '13px' }}>{currencies}</div>
            </div>
            <div className="detail-stat">
              <div className="detail-stat-label">Top-Level Domain</div>
              <div className="detail-stat-value">{tlds}</div>
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <div className="detail-stat-label" style={{ marginBottom: '8px' }}>Languages</div>
            <div className="detail-tags">
              {country.languages
                ? Object.values(country.languages).map(lang => (
                    <span key={lang} className="tag">{lang}</span>
                  ))
                : <span className="tag">N/A</span>
              }
            </div>
          </div>

          {country.continents?.length > 0 && (
            <div>
              <div className="detail-stat-label" style={{ marginBottom: '8px' }}>Continent</div>
              <div className="detail-tags">
                {country.continents.map(c => <span key={c} className="tag">{c}</span>)}
              </div>
            </div>
          )}
        </div>
      </div>

      {country.borders?.length > 0 && (
        <div style={{ marginTop: '8px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Bordering Countries</h3>
          <div className="detail-tags">
            {country.borders.map(b => {
              const neighbour = countries.find(c => c.cca3 === b)
              return (
                <Link key={b} to={`/country/${b}`} className="tag" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                  {neighbour?.flags?.svg && (
                    <img
                      src={neighbour.flags.svg}
                      alt=""
                      style={{ width: '18px', height: '12px', objectFit: 'cover', marginRight: '4px', verticalAlign: 'middle', borderRadius: '2px' }}
                    />
                  )}
                  {neighbour ? neighbour.name.common : b}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
