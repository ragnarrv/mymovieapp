import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w300';

function Discover({ addMovie, myMovies }) {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isSearch, setIsSearch] = useState(false);

  const fetchMovies = (searchQuery, pageNum, replace) => {
    const url = searchQuery
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ru-RU&query=${searchQuery}&page=${pageNum}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ru-RU&page=${pageNum}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.results) {
          // replace=true при новом поиске, false при "ещё"
          setMovies(prev => replace ? data.results : [...prev, ...data.results]);
        }
      });
  };

  useEffect(() => {
    fetchMovies('', 1, true);
  }, []);

  const handleSearch = () => {
    setPage(1);
    setIsSearch(true);
    fetchMovies(query, 1, true);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(isSearch ? query : '', nextPage, false);
  };

  const inList = (title) => {
    if (!myMovies) return false;
    return myMovies.some((m) => m.title === title);
  };

  return (
    <div className="discover-page">
      <h2>{isSearch && query ? 'Результаты поиска' : 'Популярные фильмы'}</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
        <input
          type="text"
          placeholder="Поиск фильма..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
          style={{ marginBottom: '0' }}
        />
        <button onClick={handleSearch} className="btn-add">
          Найти
        </button>
      </div>

      <div className="api-movies-list">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-item api-movie">
            {movie.poster_path ? (
              <img src={`${IMAGE_BASE}${movie.poster_path}`} alt={movie.title} className="movie-poster" />
            ) : (
              <div className="no-poster">🎬</div>
            )}
            <div className="movie-info">
              <span className="movie-title">{movie.title}</span>
              <span className="movie-year">
                ({movie.release_date ? movie.release_date.slice(0, 4) : 'Год неизвестен'})
              </span>
              <button
                  className={`btn-action ${inList(movie.title) ? 'btn-in-list' : 'btn-toggle-watched'}`}
                  onClick={() => addMovie(movie.title, movie.poster_path)}
                  disabled={inList(movie.title)}
                >
                  {inList(movie.title) ? '✓ В вашем списке' : '+ В список'}
                </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <button onClick={handleLoadMore} className="btn-add">
          Загрузить ещё
        </button>
      </div>
    </div>
  );
}

export default Discover;