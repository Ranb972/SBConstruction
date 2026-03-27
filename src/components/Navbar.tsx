import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import useActiveSection from "../hooks/useActiveSection";
import logo from "../assets/SB_Logo.png";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const activeSection = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md border-b border-gold/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex-shrink-0">
            <img
              src={logo}
              alt="SB Construction Solutions LLC"
              className="h-12 w-auto"
            />
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
                  activeSection === link.id
                    ? "text-gold"
                    : "text-gray-300 hover:text-gold"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="block h-0.5 bg-gold mt-0.5 rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="tel:+16463129557"
            className="hidden lg:inline-flex items-center gap-2 bg-gold text-dark font-semibold px-5 py-2.5 rounded-lg hover:bg-gold-light transition-colors duration-200 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Phone size={16} />
            (646) 312-9557
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-300 hover:text-gold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-dark-100 border-l border-dark-300 z-50 transform transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between p-4 border-b border-dark-300">
          <img
            src={logo}
            alt="SB Construction Solutions LLC"
            className="h-10 w-auto"
          />
          <button
            type="button"
            className="p-2 text-gray-300 hover:text-gold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col p-4 gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className={`px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                activeSection === link.id
                  ? "text-gold bg-gold/10"
                  : "text-gray-300 hover:text-gold hover:bg-dark-200"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-dark-300">
          <a
            href="tel:+16463129557"
            className="flex items-center justify-center gap-2 bg-gold text-dark font-semibold px-5 py-3 rounded-lg hover:bg-gold-light transition-colors duration-200 w-full text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Phone size={18} />
            Call (646) 312-9557
          </a>
        </div>
      </div>
    </nav>
  );
}
