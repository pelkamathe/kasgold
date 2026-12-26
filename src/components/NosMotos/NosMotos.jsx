
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";
import { motos } from "../../data/moto";
import MotorcycleCard from "../MotorcycleCard/MotorcycleCard";
import "./NosMotos.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function NosMotos() {
  const motosAccueil = motos.slice(0, 2);

  return (
    <section className="motorcycles-section" id="motos">

      <div className="motorcycles-container">

        {/* SECTION HEADER */}
        <motion.div
          className="motorcycles-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-eyebrow">
            <span className="eyebrow-line"></span>
            NOTRE COLLECTION
            <span className="eyebrow-line"></span>
          </div>

          <h2>
            Trouvez votre prochaine
            <span> moto.</span>
          </h2>

          <p>
            Découvrez notre sélection de motos alliant
            style, performance et fiabilité pour répondre
            à vos besoins.
          </p>
        </motion.div>

        {/* MOTORCYCLE GRID */}
        <motion.div
          className="motorcycles-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {motosAccueil.map((moto) => (
            <motion.div
              key={moto.id}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              <MotorcycleCard moto={moto} />
            </motion.div>
          ))}
        </motion.div>

        {/* VIEW ALL */}
        <motion.div
          className="motorcycles-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>
            Découvrez tous les modèles de notre collection.
          </p>

          <Link
            to="/nos-motos"
            className="view-all-link"
          >
            Voir toutes nos motos
            <ArrowRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
