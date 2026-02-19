import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieById } from '../services/omdbApi'
import { useFavorites } from '../context/FavoritesContext'
import LoadingSpinner from '../components/LoadingSpinner'

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  )
}

function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      width="24"
      height="24"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { toggleFavorite, isFavorite } = useFavorites()

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    getMovieById(id)
      .then(setMovie)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="loading-wrap">
        <LoadingSpinner />
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="details-page">
        <Link to="/home" className="details-back">
          <BackIcon /> Back to movies
        </Link>
        <p className="home-error">{error || 'Movie not found'}</p>
      </div>
    )
  }

  const fav = isFavorite(movie.imdbID)

  return (
    <div className="details-page">
      <Link to="/home" className="details-back">
        <BackIcon /> Back to movies
      </Link>
      <div className="details-content">
        <div className="details-poster-wrap">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="details-poster"
            />
          ) : (
            <div className="details-poster-placeholder">🎬</div>
          )}
          <button
            type="button"
            onClick={() => toggleFavorite(movie)}
            style={{
              marginTop: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: fav ? 'var(--accent)' : 'var(--bg-secondary)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            <HeartIcon filled={fav} />
            {fav ? 'In watchlist' : 'Add to watchlist'}
          </button>
        </div>
        <div className="details-info">
          <h1>{movie.Title}</h1>
          <div className="details-meta">
            {movie.Year && <span>{movie.Year}</span>}
            {movie.Rated && <span>{movie.Rated}</span>}
            {movie.Runtime && <span>{movie.Runtime}</span>}
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <span className="details-rating">⭐ {movie.imdbRating} IMDb</span>
            )}
          </div>
          {movie.Genre && (
            <div className="details-section">
              <h3>Genre</h3>
              <p>{movie.Genre}</p>
            </div>
          )}
          {movie.Plot && movie.Plot !== 'N/A' && (
            <div className="details-section">
              <h3>Plot</h3>
              <p>{movie.Plot}</p>
            </div>
          )}
          {movie.Director && movie.Director !== 'N/A' && (
            <div className="details-section">
              <h3>Director</h3>
              <p>{movie.Director}</p>
            </div>
          )}
          {movie.Actors && movie.Actors !== 'N/A' && (
            <div className="details-section">
              <h3>Actors</h3>
              <p>{movie.Actors}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
