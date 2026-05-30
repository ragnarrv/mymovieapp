import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MyMovies from './pages/MyMovies';
import Discover from './pages/Discover';
import './App.css';

function App() {
  const savedMovies = localStorage.getItem('myMovies');
  const [movies, setMovies] = useState(savedMovies ? JSON.parse(savedMovies) : []);

  const savedTheme = localStorage.getItem('theme');
  const [theme, setTheme] = useState(savedTheme || 'light');

  // useEffect для сохранения фильмов при любом изменении списка
  useEffect(() => {
    localStorage.setItem('myMovies', JSON.stringify(movies));
  }, [movies]);

  // 3. useEffect для применения темы к тегу body при её изменении
  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
    localStorage.setItem('theme', theme);
  }, [theme]);

  //  переключение темы
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const addMovie = (title, poster) => {
  if (movies.some(movie => movie.title === title)) {
    alert('Этот фильм уже есть в вашем списке!');
    return;
  }
  const newMovie = { id: Date.now(), title, poster: poster || null, isWatched: false };
  setMovies([...movies, newMovie]);
};

  const toggleWatched = (id) => {
    const updatedMovies = movies.map(movie => 
      movie.id === id ? { ...movie, isWatched: !movie.isWatched } : movie
    );
    setMovies(updatedMovies);
  };

  const deleteMovie = (id) => {
    const filteredMovies = movies.filter(movie => movie.id !== id);
    setMovies(filteredMovies);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="header-container">
          <span className="header-icon">🎬</span>
          <h1 className="header-title">КиноБаза</h1>
          
          {/* 5. Кнопка переключения темы */}
          <button onClick={toggleTheme} className="btn-action btn-theme-toggle">
            {theme === 'light' ? '🌙 Тёмная' : '☀️ Светлая'}
          </button>
        </div>
        
        {/* навигация */}
        <Navbar />

        {/* routing */}
        <Routes>
          <Route 
            path="/" 
            element={
              <MyMovies 
                movies={movies} 
                addMovie={addMovie} 
                toggleWatched={toggleWatched} 
                deleteMovie={deleteMovie} 
              />
            } 
          />
          <Route 
            path="/discover" 
           element={<Discover addMovie={addMovie} myMovies={movies} />} 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;