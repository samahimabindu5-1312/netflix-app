import MovieCard from './MovieCard'

export default function MovieGrid({ movies }) {
  return (
    <div className="movie-grid">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  )
}
