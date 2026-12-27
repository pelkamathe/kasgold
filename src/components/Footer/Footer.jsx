import { Link } from "react-router-dom";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Partie supérieure */}
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src="/icon.png"
                className="footer-logo-image"
                alt="Logo de KAS GOLD"
              />
            </Link>

            <p>
              L'univers de la moto, notre domaine. Découvrez nos motos et nos
              pièces de rechange.
            </p>
          </div>

          <div className="footer-column">
            <h3>Navigation</h3>

            <Link to="/">Accueil</Link>
            <Link to="/nos-motos">Nos motos</Link>
            <a href="/#a-propos">À propos</a>
            <a href="/#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Nous contacter</h3>

            <a href="/#contact">
              Envoyer un message
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Partie inférieure */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} KAS GOLD. Tous droits réservés.</p>

          <a href="#top" className="footer-back-top">
            Retour en haut
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://facebook.com/pelkamathe1"
            target="_blank"
            className="footer-back-top"
          >
            <ArrowUpLeft size={15} />
            Conçu par PelMa-Society
          </a>
        </div>
      </div>
    </footer>
  );
}
