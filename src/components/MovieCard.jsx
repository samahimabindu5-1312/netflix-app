import { useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      width="18"
      height="18"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function MovieCard({ movie }) {
  const navigate = useNavigate()
  const { toggleFavorite, isFavorite } = useFavorites()

  const handleClick = (e) => {
    if (e.target.closest('.movie-card-fav')) return
    navigate(`/movie/${movie.imdbID}`)
  }

  const handleFav = (e) => {
    e.stopPropagation()
    toggleFavorite(movie)
  }

  const fav = isFavorite(movie.imdbID)

  return (
    <article className="movie-card" onClick={handleClick}>
      <button
        type="button"
        className={`movie-card-fav ${fav ? 'active' : ''}`}
        onClick={handleFav}
        aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <HeartIcon filled={fav} />
      </button>
      {movie.Poster && movie.Poster !== 'N/A' ? (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="movie-card-poster"
          loading="lazy"
        />
      ) : (
        <div className="movie-card-placeholder">🎬</div>
      )}
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <p className="movie-card-meta">
          {movie.Year} {movie.Type ? `• ${movie.Type}` : ''}
        </p>
      </div>
    </article>
  )
}
