import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/navbar.css";
import logo from "../assets/logo.png";

export default function Navbar({ activeSection, onNavClick, sections }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Detect page scroll for progress bar + scrolled state
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? scrollTop / maxScroll : 0);
      setScrolled(scrollTop > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (id) => {
    onNavClick(id);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Logo */}
      <div className="navbar__logo">
        <button
          onClick={() => handleNavClick("home")}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
          aria-label="Go to home"
        >
          <img src={logo} alt="OSS Logo" className="navbar__logo-img" />
        </button>
      </div>

      {/* Desktop Nav Links */}
      <ul className="navbar__links">
        {sections.map(({ id, label }, i) => (
          <motion.li
            key={id}
            className={activeSection === id ? "active" : ""}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
          >
            <button onClick={() => handleNavClick(id)} aria-current={activeSection === id ? "page" : undefined}>
              {label}
            </button>
          </motion.li>
        ))}
      </ul>

      {/* Scroll Progress Bar */}
      <motion.div
        className="navbar__progress"
        style={{ scaleX: scrollProgress, transformOrigin: "left" }}
      />

      {/* Hamburger Button */}
      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {sections.map(({ id, label }, i) => (
              <motion.div
                key={id}
                className="nav-item-mobile"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  className={activeSection === id ? "active" : ""}
                  onClick={() => handleNavClick(id)}
                  aria-current={activeSection === id ? "page" : undefined}
                >
                  {label}
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
