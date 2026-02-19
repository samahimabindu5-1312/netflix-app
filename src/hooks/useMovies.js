import { useState, useEffect, useCallback } from 'react'
import { searchMovies, getTrendingMovies } from '../services/omdbApi'

export function useMovies(searchQuery) {
  const [movies, setMovies] = useState([])
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Load trending on mount
  useEffect(() => {
    let cancelled = false
    getTrendingMovies()
      .then((data) => {
        if (!cancelled) setTrending(Array.isArray(data) ? data : [])
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const search = useCallback(async (query) => {
    if (!query?.trim()) {
      setMovies([])
      setError(null)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const data = await searchMovies(query.trim(), 1)
      setMovies(data.Search || [])
    } catch (e) {
      setError(e.message || 'Failed to search')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    movies,
    trending,
    loading,
    error,
    search,
  }
}
