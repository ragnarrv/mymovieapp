function MovieItem({ movie, toggleWatched, deleteMovie }) {
  return (
    <div className={`movie-item ${movie.isWatched ? 'watched' : ''}`}>
      
      {movie.poster && (
        <img
          src={`https://image.tmdb.org/t/p/w92${movie.poster}`}
          alt={movie.title}
          style={{ width: '92px', height: '136px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0, marginRight: '16px' }}
        />
      )}

      <span className="movie-title">{movie.title}</span>
      
      <div className="actions">
        <button 
          onClick={() => toggleWatched(movie.id)} 
          className="btn-action btn-toggle-watched"
        >
          {movie.isWatched ? 'Отменить' : 'Просмотрено'}
        </button>
        <button 
          onClick={() => deleteMovie(movie.id)} 
          className="btn-action btn-delete"
        >
          Удалить
        </button>
      </div>
    </div>
  );
}

export default MovieItem;