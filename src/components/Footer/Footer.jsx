import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3>📚 BookHub</h3>
          <p>Discover, track and love your books.</p>
        </div>
        <div className="footer-links">
          <Link to="/browse">Browse</Link>
          <Link to="/library">My Library</Link>
          <Link to="/login">Login</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} BookHub. All rights reserved.</p>
    </footer>
  );
};

export default Footer;