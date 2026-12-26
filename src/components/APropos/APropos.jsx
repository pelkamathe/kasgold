
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./APropos.css";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function APropos() {
  return (
    <section className="about-section" id="a-propos">
      <div className="about-container">

        {/* En-tête éditorial */}
        <motion.div
          className="about-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="about-eyebrow">
            À PROPOS DE KAS GOLD
          </span>

          <h2>
            L'univers de la moto,
            <span> notre domaine.</span>
          </h2>

          <p>
            Découvrez KAS GOLD, une enseigne spécialisée dans
            la vente de motos et de pièces de rechange.
          </p>
        </motion.div>

        {/* Présentation principale */}
        <div className="about-main">

          {/* Photographie */}
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img
              src="/images/motos/image9.png"
              alt="Une moto de la gamme KAS GOLD"
            />

            <div className="about-image-caption">
              <span>KAS GOLD</span>
              <span>THE BEST QUALITY</span>
            </div>
          </motion.div>

          {/* Texte de présentation */}
          <motion.div
            className="about-content"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="about-number">01 / NOTRE IDENTITÉ</span>

            <h3>
              Une présence dans
              <br />
              l'univers de la moto.
            </h3>

            <p>
              KAS GOLD est une enseigne spécialisée dans la
              commercialisation de motos et de pièces de
              rechange. Elle propose différents modèles
              destinés aux besoins de mobilité de sa clientèle.
            </p>

            <p>
              À travers son univers et sa gamme de motos,
              KAS GOLD souhaite faire découvrir des solutions
              adaptées aux différents usages du quotidien.
            </p>

            <Link to="/nos-motos" className="about-link">
              Explorer nos modèles
              <ArrowUpRight size={19} />
            </Link>
          </motion.div>
        </div>

        {/* Activités */}
        <motion.div
          className="about-bottom"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="about-bottom-heading">
            <span className="about-number">02 / NOTRE ACTIVITÉ</span>
            <h3>Un univers dédié à la moto.</h3>
          </div>

          <div className="about-activity">
            <span>01</span>
            <div>
              <h4>Vente de motos</h4>
              <p>
                Découvrez une gamme de motos KAS GOLD
                conçues pour différents usages.
              </p>
            </div>
            <ArrowUpRight size={20} />
          </div>

          <div className="about-activity">
            <span>02</span>
            <div>
              <h4>Pièces de rechange</h4>
              <p>
                Retrouvez également des pièces de rechange
                pour l'univers de la moto.
              </p>
            </div>
            <ArrowUpRight size={20} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
