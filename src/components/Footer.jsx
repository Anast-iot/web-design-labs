import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__brand">LampVault</p>
      <nav aria-label="Footer">
        <ul className="footer__list">
          <li><Link className="footer__link" to="/">Home</Link></li>
          <li><Link className="footer__link" to="/catalog">Catalog</Link></li>
          <li><Link className="footer__link" to="/cart">Cart</Link></li>
        </ul>
      </nav>
      <p className="footer__copy">© 2026 LampVault. Student project.</p>
    </footer>
  );
}

export default Footer;
