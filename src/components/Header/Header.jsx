
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../Hero/HeaderHero.css";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "#apropos" },
  { label: "Galerie", href: "/nos-motos" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">

        {/* LOGO */}
        <a href="#accueil" className="brand-logo" onClick={closeMenu}>
          <span className="brand-icon">M</span>
          <span className="brand-name">
            KAS<span>GOLD</span>
          </span>
        </a>

        {/* NAVIGATION */}
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Nous contacter
            <ArrowUpRight size={16} />
          </a>
        </nav>

        {/* ACTION */}
        <a href="#contact" className="header-contact">
          Nous contacter
          <ArrowUpRight size={17} />
        </a>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
