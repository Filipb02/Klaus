import "../styles/Header.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <nav>
        <button className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`menu ${menuOpen ? "open" : ""}`}>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/characters">Characters</Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/adventures">Adventures</Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/stories">Stories</Link>
          </li>
        </ul>
      </nav>
      <h1>The Bard's Chronicle</h1>
      <Link className="logo-container" to="/">
        <img onClick={() => setMenuOpen(false)} src="*" alt="The Bard's Chronicle" />
      </Link>
    </header>
  );
}

export default Header;
