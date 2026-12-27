
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import "./PourquoiNousChoisir.css";

const engagements = [
  {
    number: "01",
    title: "Un choix de modèles",
    description:
      "Découvrez différents modèles de motos pour trouver celui qui correspond à vos besoins et à vos préférences.",
  },
  {
    number: "02",
    title: "Des informations claires",
    description:
      "Chaque modèle est présenté avec les informations essentielles pour vous aider à faire votre choix.",
  },
  {
    number: "03",
    title: "Un accompagnement dans votre choix",
    description:
      "Nous sommes disponibles pour vous renseigner et vous aider à identifier la moto qui vous convient.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function PourquoiNousChoisir() {
  return (
    <section className="why-section" id="engagements">
      <div className="why-container">

        {/* En-tête */}
        <motion.div
          className="why-heading"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span className="why-eyebrow" variants={itemVariants}>
            NOTRE ENGAGEMENT
          </motion.span>

          <motion.h2 variants={itemVariants}>
            Bien plus qu'une moto,
            <span> un choix qui vous ressemble.</span>
          </motion.h2>

          <motion.p variants={itemVariants}>
            Parce que choisir une moto est une décision importante,
            nous mettons à votre disposition différents modèles et
            les informations nécessaires pour faire votre choix.
          </motion.p>
        </motion.div>

        {/* Composition principale */}
        <div className="why-content">

          {/* Photographie */}
          <motion.div
            className="why-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img
              src="/images/motos/image1.webp"
              alt="Moto KAS GOLD KX 600"
            />

            <div className="why-image-overlay">
              <span>NOTRE UNIVERS</span>
              <h3>
                Trouvez la moto
                <br />
                qui vous correspond.
              </h3>
            </div>

            <div className="why-image-index">
              <span>01</span>
            </div>
          </motion.div>

          {/* Arguments */}
          <motion.div
            className="why-details"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="why-details-top">
              <span className="why-details-label">
                POURQUOI NOUS CHOISIR
              </span>
              <span className="why-details-line"></span>
            </div>

            <div className="why-list">
              {engagements.map((item) => (
                <motion.article
                  className="why-item"
                  key={item.number}
                  variants={itemVariants}
                >
                  <span className="why-item-number">
                    {item.number}
                  </span>

                  <div className="why-item-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="why-item-icon">
                    <Check size={17} strokeWidth={2} />
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.a
              href="/nos-motos"
              className="why-link"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              Découvrir nos motos
              <ArrowUpRight size={19} />
            </motion.a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
