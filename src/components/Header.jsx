import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { Menu, X, Globe, HeartPulse } from "lucide-react";
import { Logo } from "./Logo";

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Scroll detection to trigger sticky active status
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close side menu on routing transitions
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: t("home"), path: "/" },
    { name: t("about"), path: "/about" },
    { name: t("services"), path: "/services" },
    { name: t("gallery"), path: "/gallery" },
    { name: t("social"), path: "/social-videos" },
    { name: t("contact"), path: "/contact" }
  ];

  return (
    <header
      id="main-app-header"
      className={`fixed-top transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-sm py-2 border-bottom border-light"
          : "bg-white py-3"
      }`}
      style={{ zIndex: 1000 }}
    >
      <div className="container-lg">
        <div className="d-flex align-items-center justify-content-between">
          
          {/* Brand Logo & Title */}
          <Link
            id="brand-logo-link"
            to="/"
            className="d-flex align-items-center text-decoration-none"
          >
            <Logo width="115px" variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav id="desktop-navbar" className="d-none d-lg-flex align-items-center" style={{ gap: "25px" }}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`fw-semibold text-decoration-none transition-all`}
                  style={{
                    fontSize: "0.95rem",
                    color: isActive ? "#2D6A4F" : "#405048",
                    borderBottom: isActive ? "2px solid #2D6A4F" : "2px solid transparent",
                    paddingBottom: "4px"
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher & CTA */}
          <div className="d-none d-sm-flex align-items-center" style={{ gap: "15px" }}>
            <div className="dropdown d-inline-block">
              <button
                id="language-dropdown-btn"
                className="btn btn-outline-secondary btn-sm d-flex align-items-center text-uppercase fw-bold rounded-pill"
                type="button"
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                style={{ gap: "6px", fontSize: "0.80rem", padding: "0.4rem 1rem", borderColor: "#D8F3DC", color: "#2D6A4F" }}
              >
                <Globe size={14} />
                {language === "en" ? "हिन्दी" : "English"}
              </button>
            </div>

            <Link
              id="header-cta-btn"
              to="/contact"
              className="btn btn-sm text-white rounded-pill fw-bold"
              style={{
                backgroundColor: "#2D6A4F",
                padding: "0.55rem 1.4rem",
                fontSize: "0.85rem",
                border: "none"
              }}
            >
              {t("book_now")}
            </Link>
          </div>

          {/* Mobile Navigation Trigger Button */}
          <div className="d-flex d-lg-none align-items-center" style={{ gap: "12px" }}>
            <button
              id="language-mobile-btn"
              className="btn btn-sm btn-outline-success rounded-pill p-1 px-2 d-sm-none"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              style={{ fontSize: "0.75rem", borderColor: "#D8F3DC", color: "#2D6A4F" }}
            >
              {language === "en" ? "हिन्दी" : "EN"}
            </button>
            <button
              id="mobile-menu-trigger"
              className="btn border-0 text-dark p-1"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          id="mobile-navbar-drawer"
          className="position-fixed w-100 bg-white border-top border-light shadow-sm"
          style={{ top: "65px", left: 0, zIndex: 999, transition: "all 0.3s ease" }}
        >
          <div className="container py-3">
            <div className="d-flex flex-column" style={{ gap: "15px" }}>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`fw-semibold text-decoration-none px-2 py-1 rounded ${
                      isActive ? "bg-success bg-opacity-10 text-success" : "text-dark"
                    }`}
                    style={{ fontSize: "1rem" }}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="border-top border-light pt-3 d-sm-none d-flex justify-content-between align-items-center">
                <button
                  id="mobile-language-drawer-btn"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                >
                  {language === "en" ? "Switch To हिन्दी" : "English पर जाएँ"}
                </button>
                <Link
                  id="mobile-cta-drawer-btn"
                  to="/contact"
                  className="btn btn-success btn-sm w-50"
                  style={{ backgroundColor: "#2D6A4F", border: "none" }}
                >
                  {t("book_now")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
