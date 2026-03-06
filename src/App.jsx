import { useEffect, useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Domains from "./components/Domains";
import Achievements from "./components/Achievements";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";

// Section IDs — order matches page layout
export const SECTIONS = [
  { id: "home",         label: "Home" },
  { id: "domains",      label: "Domains" },
  { id: "achievements", label: "Achievements" },
  { id: "about",        label: "About Us" },
  { id: "contact",      label: "Contact Us" },
];

function App() {
  const [activeSection, setActiveSection] = useState("home");

  // ── Scroll-spy: native body scroll, IntersectionObserver ──
  useEffect(() => {
    const sectionEls = SECTIONS
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    // Use a top-biased rootMargin so a section is "active" as
    // soon as its top edge crosses the upper third of the screen.
    // threshold:0 fires as soon as any pixel is visible.
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of the viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: null,                      // observe against the viewport
        rootMargin: "-20% 0px -60% 0px", // active when in top 40% band
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // ── Nav click: smooth scroll to section ─────────────────
  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const navHeight = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--navbar-height") || "68",
      10
    );
    const top =
      target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        onNavClick={scrollToSection}
        sections={SECTIONS}
      />

      {/* No scroll-locked container — natural body scroll */}
      <div id="scroll-container">
        <section id="home" className="snap-section">
          <Hero onCTAClick={() => scrollToSection("domains")} />
        </section>

        <section id="domains" className="snap-section">
          <Domains />
        </section>

        <section id="achievements" className="snap-section">
          <Achievements />
        </section>

        <section id="about" className="snap-section">
          <AboutUs />
        </section>

        <section id="contact" className="snap-section">
          <Contact />
        </section>
      </div>
    </>
  );
}

export default App;
