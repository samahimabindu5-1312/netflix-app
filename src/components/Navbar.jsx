import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useSearch } from '../context/SearchContext'
import '../styles/navbar.css'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

export default function Navbar({ scrolled, showSearch = true }) {
  const { user, logout } = useAuth()
  const { query, setQuery } = useSearch()

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/home" className="navbar-logo">
        NETFLIX
      </Link>
      {showSearch && (
        <div className="navbar-center">
          <div className="navbar-search-wrap">
            <SearchIcon />
            <input
              type="search"
              className="navbar-search"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      )}
      <div className="navbar-right">
        {user && <span className="navbar-user">Hi, {user.name}</span>}
        <button type="button" className="navbar-btn" onClick={logout}>
          Sign out
        </button>
      </div>
    </nav>
  )
}
