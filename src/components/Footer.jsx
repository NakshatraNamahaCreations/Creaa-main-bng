import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "/logo-1.png";
import "./Footer.css";

const FOOTER_DROPDOWN_CLOSE_DELAY = 2000; // 💡 2 seconds

const Footer = () => {
  const [activeFooterDropdown, setActiveFooterDropdown] = useState(null);
  const footerCloseTimeout = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(footerCloseTimeout.current);
    };
  }, []);

  const openFooterMenu = (name) => {
    clearTimeout(footerCloseTimeout.current);
    setActiveFooterDropdown(name);
  };

  const closeFooterMenuDelayed = () => {
    clearTimeout(footerCloseTimeout.current);
    footerCloseTimeout.current = setTimeout(() => {
      setActiveFooterDropdown(null);
    }, FOOTER_DROPDOWN_CLOSE_DELAY); // ⏱️ 2s delay
  };

  const cancelFooterClose = () => {
    clearTimeout(footerCloseTimeout.current);
  };

  return (
    <footer className="footer-section">
      {/* Background Decorative Elements */}
      <div className="footer-bg-elements">
        <div className="bg-book"></div>
        <div className="bg-pencil"></div>
        <div className="bg-circle-1"></div>
        <div className="bg-circle-2"></div>
        <div className="bg-circle-3"></div>
        <div className="bg-arrow"></div>
        <div className="bg-arc"></div>
      </div>
      <div className="footer-container">
        
        {/* Column 1 - Logo and Philosophy */}
        <div className="footer-column footer-about">
          <div className="footer-about-background">
            <div className="elementor-background-overlay"></div>
            <div className="footer-about-content">
              <div className="footer-logo">
                <img src={Logo} alt="CREAA Academy" className="footer-logo-img" />
             
              </div>
              <p className="footer-description">
                At Creaa Institute, our core philosophy centers around the idea that education extends far beyond the realms of routine lessons and assignments. Our unwavering commitment lies in reshaping the traditional classroom experience into a captivating and enriching voyage, one that kindles an enduring ardor for lifelong learning.
              </p>
            </div>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-column footer-links">
          <h4 className="footer-title">QUICK LINKS</h4>
          <nav className="footer-nav">
            <ul className="footer-menu">
              <li className="menu-item">
                <Link to="/" className="footer-link active">HOME</Link>
              </li>
              
              {/* <li className="menu-item menu-item-has-children">
                <a href="#" className="footer-link">
                  ABOUT US
                  <span className="ha-submenu-indicator-wrap">
                    <i className="fas fa-angle-down"></i>
                  </span>
                </a>
                <ul className="sub-menu">
                  <li><Link to="/philosophy" className="footer-link">Philosophy</Link></li>
                  <li><Link to="/mission-and-vision" className="footer-link">Mission And Vision</Link></li>
                  <li><Link to="/management-speaks" className="footer-link">Management Speaks</Link></li>
                  <li><Link to="/why-creaa" className="footer-link">Why Creaa</Link></li>
                </ul>
              </li> */}
                <li
  className="menu-item menu-item-has-children"
  onMouseEnter={() => openFooterMenu("about")}
  onMouseLeave={closeFooterMenuDelayed}
>
  <a href="#" className="footer-link">
    ABOUT US
    <span className="ha-submenu-indicator-wrap">
      <i className="fas fa-angle-down"></i>
    </span>
  </a>
  <ul
    className={`sub-menu ${
      activeFooterDropdown === "about" ? "show" : ""
    }`}
    onMouseEnter={cancelFooterClose}
    onMouseLeave={closeFooterMenuDelayed}
  >
    <li><Link to="/philosophy" className="footer-link">Philosophy</Link></li>
    <li><Link to="/mission-and-vision" className="footer-link">Mission And Vision</Link></li>
    <li><Link to="/management-speaks" className="footer-link">Management Speaks</Link></li>
    <li><Link to="/why-creaa" className="footer-link">Why Creaa</Link></li>
  </ul>
</li>


              {/* <li className="menu-item menu-item-has-children">
                <a href="#" className="footer-link">
                  ACADEMICS
                  <span className="ha-submenu-indicator-wrap">
                    <i className="fas fa-angle-down"></i>
                  </span>
                </a>
                <ul className="sub-menu">
                  <li><Link to="/pre-primary-montessori" className="footer-link">Pre-Primary Montessori</Link></li>
                  <li><Link to="/elementary-montessori" className="footer-link">Elementary Montessori</Link></li>
                  <li><Link to="/cbse-curriculum" className="footer-link">CBSC Curriculum</Link></li>
                  <li><Link to="/friyay" className="footer-link">FRIYAY</Link></li>
                </ul>
              </li> */}
              <li
  className="menu-item menu-item-has-children"
  onMouseEnter={() => openFooterMenu("academics")}
  onMouseLeave={closeFooterMenuDelayed}
>
  <a href="#" className="footer-link">
    ACADEMICS
    <span className="ha-submenu-indicator-wrap">
      <i className="fas fa-angle-down"></i>
    </span>
  </a>
  <ul
    className={`sub-menu ${
      activeFooterDropdown === "academics" ? "show" : ""
    }`}
    onMouseEnter={cancelFooterClose}
    onMouseLeave={closeFooterMenuDelayed}
  >
    <li><Link to="/pre-primary-montessori" className="footer-link">Pre-Primary Montessori</Link></li>
    <li><Link to="/elementary-montessori" className="footer-link">Elementary Montessori</Link></li>
    <li><Link to="/cbse-curriculum" className="footer-link">CBSE Curriculum</Link></li>
    <li><Link to="/friyay" className="footer-link">FRIYAY</Link></li>
  </ul>
</li>


              {/* <li className="menu-item menu-item-has-children">
                <a href="#" className="footer-link">
                  ADMISSIONS
                  <span className="ha-submenu-indicator-wrap">
                    <i className="fas fa-angle-down"></i>
                  </span>
                </a>
                <ul className="sub-menu">
                  <li><Link to="/admission-process" className="footer-link">Admission Process</Link></li>
                  <li><a href="https://creaaacademy.edchemy.com/" target="_blank" rel="noopener noreferrer" className="footer-link">ONLINE APPLICATION</a></li>
                  <li><Link to="/rules-and-regulations" className="footer-link">Rules and Regulations</Link></li>
                </ul>
              </li> */}
              <li
  className="menu-item menu-item-has-children"
  onMouseEnter={() => openFooterMenu("admissions")}
  onMouseLeave={closeFooterMenuDelayed}
>
  <a href="#" className="footer-link">
    ADMISSIONS
    <span className="ha-submenu-indicator-wrap">
      <i className="fas fa-angle-down"></i>
    </span>
  </a>
  <ul
    className={`sub-menu ${
      activeFooterDropdown === "admissions" ? "show" : ""
    }`}
    onMouseEnter={cancelFooterClose}
    onMouseLeave={closeFooterMenuDelayed}
  >
    <li><Link to="/admission-process" className="footer-link">Admission Process</Link></li>
    <li><a href="https://creaaacademy.edchemy.com/" target="_blank" rel="noopener noreferrer" className="footer-link">ONLINE APPLICATION</a></li>
    <li><Link to="/rules-and-regulations" className="footer-link">Rules and Regulations</Link></li>
  </ul>
</li>


              <li className="menu-item">
                <Link to="/facilities" className="footer-link">FACILITIES</Link>
              </li>
              <li className="menu-item">
                <Link to="/activities" className="footer-link">ACTIVITIES</Link>
              </li>
              <li className="menu-item">
                <Link to="/gallery" className="footer-link">GALLERY</Link>
              </li>
              <li className="menu-item">
                <Link to="/mandatory-disclosure" className="footer-link">MANDATORY DISCLOSURE</Link>
              </li>
              <li className="menu-item">
                <Link to="/contact-us" className="footer-link">CONTACT US</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Column 3 - Contact Us */}
        <div className="footer-column footer-contact">
          <h4 className="footer-title">CONTACT US</h4>
          
         <ul className="elementor-icon-list-items">

  {/* Address */}
  <li className="elementor-icon-list-item">
    <span className="elementor-icon-list-icon">
      <i aria-hidden="true" className="icon icon-map-marker">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </i>
    </span>
    <span className="elementor-icon-list-text">
      #85/2, 11th 'A' Cross, Balaji Layout, Vajarahalli, Kanakapura Main Road, Bengaluru - 560109.
    </span>
  </li>

  {/* Phone Numbers */}
  <li className="elementor-icon-list-item">
    <span className="elementor-icon-list-icon">
      <i aria-hidden="true" className="icon icon-phone-call2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      </i>
    </span>
    <span className="elementor-icon-list-text">
      <a href="tel:+919341228943" className="footer-phone">+91 9341228943</a><br />
      <a href="tel:08041177678" className="footer-phone">080 - 41177678</a>
    </span>
  </li>

  {/* Email */}
  <li className="elementor-icon-list-item">
    <span className="elementor-icon-list-icon">
      <i aria-hidden="true" className="fas fa-envelope-open"></i>
    </span>
    <span className="elementor-icon-list-text">
      <a 
        href="mailto:creaaacademy@gmail.com"
        className="footer-email"
      >
        creaaacademy@gmail.com
      </a>
    </span>
  </li>

</ul>

          <div className="elementor-social-icons-wrapper elementor-grid" role="list">
            <span className="elementor-grid-item" role="listitem">
              <a 
                className="elementor-icon elementor-social-icon elementor-social-icon-facebook elementor-repeater-item-650faf8" 
                href="https://www.facebook.com/CREAASchoolCBSE" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="elementor-screen-only">Facebook</span>
                <i aria-hidden="true" className="fab fa-facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </i>
              </a>
            </span>
            
            <span className="elementor-grid-item" role="listitem">
              <a 
                className="elementor-icon elementor-social-icon elementor-social-icon-instagram elementor-repeater-item-ca39bb8" 
                href="https://www.instagram.com/creaaacademy" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="elementor-screen-only">Instagram</span>
                <i aria-hidden="true" className="fab fa-instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </i>
              </a>
            </span>
          </div>
        </div>

        {/* Column 4 - Google Map */}
        <div className="footer-column footer-map">
          <div className="footer-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.876824!2d77.540408!3d12.876824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUyJzM2LjYiTiA3N8KwMzInMjUuNSJF!5e0!3m2!1sen!2sin!4v1635123456789!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CREAA Academy Location"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Footer Bottom Bar */}
   {/* Footer Bottom Bar */}
<div className="footer-bottom">
  <div className="footer-bottom-container">
    <p className="footer-copyright">
      ©2023 Creaa Academy. All rights reserved. Designed and Developed By{" "}
      <strong>
        <a
          href="https://www.nakshatranamahacreations.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-dev-link"
        >
          Nakshatra Namaha Creations
        </a>
      </strong>
    </p>
  </div>
</div>

    </footer>
  );
};

export default Footer;
