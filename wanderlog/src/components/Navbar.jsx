import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBucket } from '../context/BucketContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { bucketList, visitedList } = useBucket()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <NavLink to="/explore" className="nav-brand">
        Wander<span>Log</span>
      </NavLink>

      <div className="nav-links">
        <NavLink
          to="/explore"
          className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
        >
          🌍 Explore
        </NavLink>
        <NavLink
          to="/bucketlist"
          className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
        >
          ✈️ My List
          {(bucketList.length + visitedList.length) > 0 && (
            <span style={{
              background: 'var(--gold)',
              color: '#fff',
              borderRadius: '20px',
              padding: '1px 7px',
              fontSize: '11px',
              marginLeft: '6px',
            }}>
              {bucketList.length + visitedList.length}
            </span>
          )}
        </NavLink>
      </div>

      <div className="nav-user">
        <span>👤 {user?.email?.split('@')[0]}</span>
        <button className="nav-logout" onClick={handleLogout}>Sign out</button>
      </div>
    </nav>
  )
}
