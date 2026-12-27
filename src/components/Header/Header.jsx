import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../Hero/HeaderHero.css";
import { href, Link } from "react-router-dom";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "#apropos" },
  { label: "Nos motos", href: "/nos-motos" },
  { label: "Gallerie", href : "/gallerie"},
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* LOGO */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-name">
            <img
              src="/logo-kas-gold.png"
              className="brand-logo-image"
              alt="Logo de l'entreprise KAS-GOLD"
            />
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}

          <a href="#contact" className="mobile-contact" onClick={closeMenu}>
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
