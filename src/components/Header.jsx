import { Link, NavLink } from "react-router-dom";
import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/">LampVault</Link>
      <nav className="header__nav" aria-label="Main">
        <ul className="header__list">
          <li><NavLink className="header__link" to="/" end>Home</NavLink></li>
          <li><NavLink className="header__link" to="/catalog">Catalog</NavLink></li>
          <li><NavLink className="header__link" to="/cart">Cart</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
