import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEO from "../components/SEO/SEO";
import { motos } from "../data/moto";
import MotorcycleCard from "../components/MotorcycleCard/MotorcycleCard";

import "../components/NosMotos/NosMotos.css";
import "./NosMotosPage.css";

export default function NosMotosPage() {
  return (
    <main className="catalog-page">
      <SEO
        title="Nos motos - Découvrez notre gamme - KAS GOLD"
        description="Explorez la gamme de motos proposée par KAS GOLD. Découvrez différents modèles, consultez leurs caractéristiques et contactez-nous pour plus d'informations."
        path="/nos-motos"
      />
      {/* PAGE INTRO */}
      <section className="catalog-hero">
        <div className="catalog-container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/" className="catalog-back">
              <ArrowLeft size={16} />
              Retour à l'accueil
            </Link>
            <h1>
              Toutes nos
              <span> motos.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* MOTORCYCLE GALLERY */}
      <section className="catalog-gallery">
        <div className="catalog-container">
          <div className="catalog-gallery-heading">
            <h2>Notre catalogue</h2>
            <span>{motos.length} modèles</span>
          </div>

          <motion.div
            className="motorcycles-grid"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {motos.map((moto) => (
              <motion.div
                key={moto.id}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <MotorcycleCard moto={moto} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
