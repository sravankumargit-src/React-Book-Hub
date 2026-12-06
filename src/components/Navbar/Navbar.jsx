import { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../context/AuthContext.jsx";
import ToastContext from "../../context/ToastContext.jsx";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const [menuOpen, setMenuOpen] = useState(false); // phone menu open or closed

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    showToast("You are logged out");
  };

  // Class for the links box: add "open" when the phone menu is open
  let linksClass = "nav-links";
  if (menuOpen) {
    linksClass = "nav-links open";
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          📚 BookHub
        </Link>

        {/* This ☰ button is only visible on phones */}
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={linksClass}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/browse" onClick={closeMenu}>Browse</NavLink>
          <NavLink to="/library" onClick={closeMenu}>My Library</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          {/* If logged in show the name + Logout, otherwise show Login */}
          {user && <span className="nav-user">Hi, {user.split("@")[0]}</span>}
          {user && (
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          )}
          {!user && (
            <Link to="/login" className="btn btn-primary" onClick={closeMenu}>
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;