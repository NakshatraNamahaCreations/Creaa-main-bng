import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const DROPDOWN_CLOSE_DELAY = 500;
const MOBILE_BREAKPOINT = 990;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const closeTimeout = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(closeTimeout.current);
    };
  }, []);

  useEffect(() => {
    function handleDocClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    }
    document.addEventListener("click", handleDocClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleDocClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function openMenu(name) {
    clearTimeout(closeTimeout.current);
    setActiveDropdown(name);
  }

  function closeMenuDelayed() {
    clearTimeout(closeTimeout.current);
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, DROPDOWN_CLOSE_DELAY);
  }

  function cancelClose() {
    clearTimeout(closeTimeout.current);
  }

  function toggleDropdownMobile(name) {
    setActiveDropdown((s) => (s === name ? null : name));
  }

  function handleNavLinkClick() {
    if (mobileOpen) setMobileOpen(false);
    setActiveDropdown(null);
  }

  function isMobileViewport() {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= MOBILE_BREAKPOINT;
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={handleNavLinkClick}>
          <img src="/images/logo-1.png" alt="Creaa logo" />
        </Link>

        <button
          className={`hamburger ${mobileOpen ? "is-open" : ""}`}
          onClick={() => setMobileOpen((s) => !s)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${mobileOpen ? "open" : ""}`} ref={navRef}>
          <ul>
            <li>
              <Link to="/" onClick={handleNavLinkClick}>
                HOME
              </Link>
            </li>

            {/* ABOUT US */}
            <li
              className="has-sub"
              onMouseEnter={() => {
                if (!isMobileViewport()) openMenu("about");
              }}
              onMouseLeave={() => {
                if (!isMobileViewport()) closeMenuDelayed();
              }}
            >
              <button
                aria-expanded={activeDropdown === "about"}
                className="sub-trigger"
                onClick={(e) => {
                  if (isMobileViewport()) {
                    e.preventDefault();
                    toggleDropdownMobile("about");
                  }
                }}
              >
                ABOUT US
              </button>

              <div
                className={`dropdown ${activeDropdown === "about" ? "show" : ""}`}
                onMouseEnter={cancelClose}
                onMouseLeave={() => {
                  if (!isMobileViewport()) closeMenuDelayed();
                }}
              >
                <ul>
                  <li>
                    <Link to="/philosophy" onClick={handleNavLinkClick}>
                      Philosophy
                    </Link>
                  </li>
                  <li>
                    <Link to="/mission-and-vision" onClick={handleNavLinkClick}>
                      Mission And Vision
                    </Link>
                  </li>
                  <li>
                    <Link to="/management-speaks" onClick={handleNavLinkClick}>
                      Management Speaks
                    </Link>
                  </li>
                  <li>
                    <Link to="/why-creaa" onClick={handleNavLinkClick}>
                      Why Creaa
                    </Link>
                  </li>
                </ul>
              </div>
            </li>

            {/* ACADEMICS */}
            <li
              className="has-sub"
              onMouseEnter={() => {
                if (!isMobileViewport()) openMenu("academics");
              }}
              onMouseLeave={() => {
                if (!isMobileViewport()) closeMenuDelayed();
              }}
            >
              <button
                aria-expanded={activeDropdown === "academics"}
                className="sub-trigger"
                onClick={(e) => {
                  if (isMobileViewport()) {
                    e.preventDefault();
                    toggleDropdownMobile("academics");
                  }
                }}
              >
                ACADEMICS
              </button>

              <div
                className={`dropdown ${activeDropdown === "academics" ? "show" : ""}`}
                onMouseEnter={cancelClose}
                onMouseLeave={() => {
                  if (!isMobileViewport()) closeMenuDelayed();
                }}
              >
                <ul>
                  <li>
                    <Link to="/pre-primary-montessori" onClick={handleNavLinkClick}>
                      Pre-Primary Montessori
                    </Link>
                  </li>
                  <li>
                    <Link to="/elementary-montessori" onClick={handleNavLinkClick}>
                      Elementary Montessori
                    </Link>
                  </li>
                  <li>
                    <Link to="/cbse-curriculum" onClick={handleNavLinkClick}>
                      CBSE Curriculum
                    </Link>
                  </li>
                  <li>
                    <Link to="/friyay" onClick={handleNavLinkClick}>
                      FRIYAY
                    </Link>
                  </li>
                </ul>
              </div>
            </li>

            {/* ADMISSIONS (FIXED) */}
            <li
              className="has-sub"
              onMouseEnter={() => {
                if (!isMobileViewport()) openMenu("admission");
              }}
              onMouseLeave={() => {
                if (!isMobileViewport()) closeMenuDelayed();
              }}
            >
              <button
                aria-expanded={activeDropdown === "admission"}
                className="sub-trigger"
                onClick={(e) => {
                  if (isMobileViewport()) {
                    e.preventDefault();
                    toggleDropdownMobile("admission");
                  }
                }}
              >
                ADMISSIONS
              </button>

              <div
                className={`dropdown ${activeDropdown === "admission" ? "show" : ""}`}
                onMouseEnter={cancelClose}
                onMouseLeave={() => {
                  if (!isMobileViewport()) closeMenuDelayed();
                }}
              >
                <ul>
                  <li>
                    <Link to="/facilities" onClick={handleNavLinkClick}>
                      Facilities
                    </Link>
                  </li>
                  <li>
                    <Link to="/elementary-montessori" onClick={handleNavLinkClick}>
                      ONLINE APPLICATION
                    </Link>
                  </li>
                  <li>
                    <Link to="/rules-and-regulaion" onClick={handleNavLinkClick}>
                      Rules and Regulation
                    </Link>
                  </li>
                 
                </ul>
              </div>
            </li>

            {/* OTHERS */}
            <li>
              <Link to="/facilities" onClick={handleNavLinkClick}>
                FACILITIES
              </Link>
            </li>
            <li>
              <Link to="/activities" onClick={handleNavLinkClick}>
                ACTVITIES
              </Link>
            </li>
            <li>
              <Link to="/gallery" onClick={handleNavLinkClick}>
                GALLERY
              </Link>
            </li>

            <li>
              <Link to="/contact" onClick={handleNavLinkClick}>
                CONTACT US
              </Link>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
}
