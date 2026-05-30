import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
        Мой список
      </NavLink>
      <NavLink to="/discover" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
        Каталог API
      </NavLink>
    </nav>
  );
}

export default Navbar;