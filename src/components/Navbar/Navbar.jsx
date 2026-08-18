import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiUser } from "react-icons/fi";
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/booking", label: "Booking" },
  { to: "/booking-history", label: "Booking History" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className={`de-navbar ${scrolled ? "de-navbar-scrolled" : ""}`}>
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="de-logo" onClick={() => setOpen(false)}>
          Drive<span>Ease</span>
        </Link>

        <div className={`de-nav-links ${open ? "de-nav-open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `de-nav-link ${isActive ? "active" : ""}`}
              onClick={() => setOpen(false)}
              end={link.to === "/"}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="de-nav-auth">
            {user ? (
              <div className="d-flex align-items-center gap-2">
                <span className="de-user-chip">
                  <FiUser size={14} className="me-1" />
                  {user.name?.split(" ")[0]}
                </span>
                <button className="btn-outline-custom btn-sm-custom" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <>
                <NavLink to="/login" className="de-nav-link" onClick={() => setOpen(false)}>
                  Login
                </NavLink>
                <NavLink to="/signup" onClick={() => setOpen(false)}>
                  <button className="btn-primary-custom btn-sm-custom">Signup</button>
                </NavLink>
              </>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center">
          <DarkModeToggle />
          <button
            className="de-hamburger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
