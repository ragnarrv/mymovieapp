import MovieItem from './MovieItem';

function MovieList({ movies, toggleWatched, deleteMovie }) {
  return (
    <div>
      {movies.map((movie) => (
        <MovieItem 
          key={movie.id} 
          movie={movie} 
          toggleWatched={toggleWatched}
          deleteMovie={deleteMovie}
        />
      ))}
    </div>
  );
}

export default MovieList;