import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleDropdownToggle = (dropdown) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(dropdown);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/logo-1.png" alt="CREAA Academy Logo" className="logo-image" />
        </Link>
        
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="menu-item">
            <Link to="/" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">HOME</span>
            </Link>
          </li>

          <li className={`menu-item menu-item-has-children ${openDropdown === 'about' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="navbar-link" 
              onClick={(e) => {
                e.preventDefault();
                handleDropdownToggle('about');
              }}
            >
              <span className="menu-item-title">ABOUT US</span>
            </a>
            <span className="submenu-indicator">▼</span>
            <ul className="sub-menu">
              <li className="menu-item">
                <Link to="/philosophy" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Philosophy</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/mission-and-vision" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Mission And Vision</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/management-speaks" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Management Speaks</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/why-creaa" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Why CREAA</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className={`menu-item menu-item-has-children ${openDropdown === 'academics' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="navbar-link" 
              onClick={(e) => {
                e.preventDefault();
                handleDropdownToggle('academics');
              }}
            >
              <span className="menu-item-title">ACADEMICS</span>
            </a>
            <span className="submenu-indicator">▼</span>
            <ul className="sub-menu">
              <li className="menu-item">
                <Link to="/pre-primary-montessori" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Pre-Primary Montessori</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/elementary-montessori" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Elementary Montessori</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/cbse-curriculum" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">CBSE Curriculum</span>
                </Link>
              </li>
              <li className="menu-item">
                <Link to="/friyay" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">FRIYAY</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className={`menu-item menu-item-has-children ${openDropdown === 'admissions' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="navbar-link" 
              onClick={(e) => {
                e.preventDefault();
                handleDropdownToggle('admissions');
              }}
            >
              <span className="menu-item-title">ADMISSIONS</span>
            </a>
            <span className="submenu-indicator">▼</span>
            <ul className="sub-menu">
              <li className="menu-item">
                <Link to="/admission-process" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Admission Process</span>
                </Link>
              </li>
              <li className="menu-item">
                <a 
                  href="https://creaaacademy.edchemy.com/" 
                  className="navbar-link" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  <span className="menu-item-title">ONLINE APPLICATION</span>
                </a>
              </li>
              <li className="menu-item">
                <Link to="/rules-and-regulations" className="navbar-link" onClick={closeMenu}>
                  <span className="menu-item-title">Rules and Regulations</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="menu-item">
            <Link to="/facilities" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">FACILITIES</span>
            </Link>
          </li>

          <li className="menu-item">
            <Link to="/activities" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">ACTIVITIES</span>
            </Link>
          </li>

          <li className="menu-item">
            <Link to="/gallery" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">GALLERY</span>
            </Link>
          </li>

          <li className="menu-item">
            <Link to="/mandatory-disclosure" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">MANDATORY DISCLOSURE</span>
            </Link>
          </li>

          <li className="menu-item">
            <Link to="/contact-us" className="navbar-link" onClick={closeMenu}>
              <span className="menu-item-title">CONTACT US</span>
            </Link>
          </li>
        </ul>

        <div className="navbar-toggle" onClick={toggleMenu}>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
