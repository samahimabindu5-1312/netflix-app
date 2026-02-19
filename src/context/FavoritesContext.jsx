import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext(null)
const STORAGE_KEY = 'netflix_favorites'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setFavorites(JSON.parse(stored))
    } catch (e) {
      console.error('Failed to load favorites:', e)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.find((m) => m.imdbID === movie.imdbID)
      if (exists) return prev.filter((m) => m.imdbID !== movie.imdbID)
      return [...prev, { ...movie }]
    })
  }

  const isFavorite = (imdbID) => favorites.some((m) => m.imdbID === imdbID)

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
