import { NavLink } from "react-router-dom";

export default function Navbar({ totalSongs }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-dot" />
        <strong>Kodigo Music</strong>
      </div>

      <nav className="nav-links">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/biblioteca">
          Biblioteca ({totalSongs})
        </NavLink>
      </nav>
    </header>
  );
}