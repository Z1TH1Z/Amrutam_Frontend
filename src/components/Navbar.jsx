import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Onboarding', href: '#onboarding' },
    { name: 'FAQ', href: '/faq', isRoute: true },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="top-banner">
        <div className="container top-banner-content">
          <span>Register Yourself As An Amrutam Doctor</span>
          <a href="#join" className="banner-btn">
            <span className="banner-icon">👤</span>
            Join Now
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container navbar-container">
          <Link to="/" className="navbar-logo">
            <div className="logo-placeholder">
              <span className="logo-text">🌿 AMRUTAM</span>
            </div>
          </Link>

          <button
            className={`navbar-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <ul className="navbar-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.isRoute ? (
                    <Link to={link.href} onClick={() => setIsMenuOpen(false)}>
                      {link.name}
                    </Link>
                  ) : (
                    <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
