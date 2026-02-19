import { useEffect } from 'react'
import { useSearch } from '../context/SearchContext'
import { useDebounce } from '../hooks/useDebounce'
import { useMovies } from '../hooks/useMovies'
import { useFavorites } from '../context/FavoritesContext'
import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import SkeletonCard from '../components/SkeletonCard'
import '../styles/home.css'

export default function Home() {
  const { query } = useSearch()
  const debouncedQuery = useDebounce(query, 400)
  const { movies, trending, loading, error, search } = useMovies()
  const { favorites } = useFavorites()

  useEffect(() => {
    search(debouncedQuery)
  }, [debouncedQuery, search])

  const showTrending = !debouncedQuery.trim()
  const list = debouncedQuery.trim() ? movies : trending

  return (
    <div className="home-page">
      {favorites.length > 0 && !debouncedQuery.trim() && (
        <section className="home-section">
          <h2 className="home-section-title">My Watchlist</h2>
          <MovieGrid movies={favorites} />
        </section>
      )}
      <section className="home-section">
        <h2 className="home-section-title">
          {debouncedQuery.trim() ? 'Search results' : 'Trending movies'}
        </h2>
        {loading && (
          <div className="movie-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}
        {!loading && error && (
          <div className="home-error">
            <p>{error}</p>
          </div>
        )}
        {!loading && !error && list.length > 0 && (
          <MovieGrid movies={list} />
        )}
        {!loading && !error && list.length === 0 && (
          <div className="home-empty">
            <p>
              {showTrending
                ? 'No trending movies right now. Try searching above.'
                : 'No movies found. Try a different search.'}
            </p>
            <small>Search for movies using the search bar</small>
          </div>
        )}
      </section>
    </div>
  )
}
