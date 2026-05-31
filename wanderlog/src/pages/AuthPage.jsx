import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AuthPage() {
  const [tab, setTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (tab === 'login') {
        await login(email, password)
      } else {
        await signup(email, password)
      }
      navigate('/explore')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div className="auth-hero-brand">Wander<span>Log</span></div>
        <div className="auth-hero-tagline">Your Travel Bucket List, Powered by Real-World Data</div>
        <div className="auth-hero-stats">
          <div className="auth-stat">
            <div className="auth-stat-num">250+</div>
            <div className="auth-stat-label">Countries</div>
          </div>
          <div className="auth-stat">
            <div className="auth-stat-num">8B+</div>
            <div className="auth-stat-label">People</div>
          </div>
          <div className="auth-stat">
            <div className="auth-stat-num">∞</div>
            <div className="auth-stat-label">Adventures</div>
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h2>{tab === 'login' ? 'Welcome back' : 'Start exploring'}</h2>
          <p>{tab === 'login' ? 'Sign in to your travel journal' : 'Create your free WanderLog account'}</p>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
              onClick={() => { setTab('login'); setError('') }}
            >
              Sign In
            </button>
            <button
              className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
              onClick={() => { setTab('signup'); setError('') }}
            >
              Sign Up
            </button>
          </div>

          <div className="hint">
            🔑 Use <strong>eve.holt@reqres.in</strong> with any password to sign in.
            Other test emails: george.bluth@reqres.in, janet.weaver@reqres.in
          </div>

          {error && <div className="error-msg">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="eve.holt@reqres.in"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Any password works"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Please wait…' : tab === 'login' ? '→ Sign In' : '→ Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
