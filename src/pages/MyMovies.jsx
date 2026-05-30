import MovieList from '../components/MovieList';

function MyMovies({ movies, addMovie, toggleWatched, deleteMovie }) {
  return (
    <div>
      
      {movies.length === 0 ? (
        <p style={{ textAlign: 'center' }}>Список пуст. Добавьте первый фильм!</p>
      ) : (
        <MovieList 
          movies={movies} 
          toggleWatched={toggleWatched} 
          deleteMovie={deleteMovie} 
        />
      )}
    </div>
  );
}

export default MyMovies;