import { useState, useEffect } from "react";

const navLinks = ["Features", "Pricing", "Testimonials", "FAQ"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (section) => {
    setMenuOpen(false);
    const el = document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur ${
        scrolled
          ? "bg-dark/90 border-b border-white/5 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 1L16 5V13L9 17L2 13V5L9 1Z" fill="#172B36" />
              <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" opacity="0.7" />
            </svg>
          </div>
          <span className="font-black text-lg tracking-tight text-light">
            Lumina<span className="text-primary">AI</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleNav(link)}
              className="text-sm font-medium text-light/60 hover:text-primary transition-colors duration-200"
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm font-medium text-light/70 hover:text-light transition-colors duration-200">
            Sign in
          </button>
          <button
            onClick={() => handleNav("Pricing")}
            className="bg-primary text-dark text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-accent transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
          >
            Get started free
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-light transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-light transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-light transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-dark/95 border-t border-white/5`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleNav(link)}
              className="text-left px-4 py-3 text-sm font-medium text-light/70 hover:text-primary hover:bg-teal/20 rounded-lg transition-all duration-200"
            >
              {link}
            </button>
          ))}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2">
            <button className="text-sm font-medium text-light/60 py-2">Sign in</button>
            <button
              onClick={() => handleNav("Pricing")}
              className="bg-primary text-dark text-sm font-bold px-5 py-3 rounded-lg"
            >
              Get started free
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
