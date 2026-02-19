/**
 * OMDb API service
 * Base URL: https://www.omdbapi.com/
 * Docs: https://www.omdbapi.com/
 */

const BASE_URL = 'https://www.omdbapi.com'

function getApiKey() {
  const key = import.meta.env.VITE_OMDB_API_KEY
  if (!key) throw new Error('Missing VITE_OMDB_API_KEY in environment')
  return key
}

async function request(params) {
  const url = new URL(BASE_URL)
  url.searchParams.set('apikey', getApiKey())
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== '') url.searchParams.set(k, v)
  })

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`API request failed: ${res.status}`)
  const data = await res.json()
  if (data.Response === 'False') throw new Error(data.Error || 'Unknown API error')
  return data
}

/**
 * Search movies by title
 * @param {string} query - Search term
 * @param {number} page - Page number (1-indexed)
 * @returns {Promise<{Search: Array, totalResults: string}>}
 */
export async function searchMovies(query, page = 1) {
  return request({ s: query, page: String(page) })
}

/**
 * Get movie details by IMDb ID
 * @param {string} imdbID - IMDb ID (e.g. tt1375666)
 * @returns {Promise<Object>}
 */
export async function getMovieById(imdbID) {
  return request({ i: imdbID, plot: 'full' })
}

/**
 * Fetch trending/popular movies (using common search terms)
 * OMDb doesn't have a "trending" endpoint, so we use popular terms
 */
export async function getTrendingMovies() {
  const terms = ['inception', 'avatar', 'avengers', 'matrix', 'batman']
  const randomTerm = terms[Math.floor(Math.random() * terms.length)]
  const data = await request({ s: randomTerm, page: '1' })
  return data.Search || []
}
