import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./Gallerie.css";
import SEO from "../components/SEO/SEO";

const photos = [
  {
    id: 1,
    src: "/galerie/photo2.jpg",
    alt: "Le comedien JTM FIMBO avec sa moto",
    caption: "La passion de la moto",
  },
  {
    id: 2,
    src: "/galerie/photo1.jpg",
    alt: "Deux filles savourent la douceur de la moto",
    caption: "Chaque trajet a son histoire",
  },
  {
    id: 3,
    src: "/galerie/photo3.jpg",
    alt: "Un propriétaire de moto KAS GOLD",
    caption: "La communauté KAS GOLD",
  },
  {
    id: 4,
    src: "/galerie/photo4.jpg",
    alt: "Une moto de la gamme KAS GOLD",
    caption: "Sur la route",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const photoVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Galerie() {
  const [activePhoto, setActivePhoto] = useState(null);

  const closeLightbox = () => setActivePhoto(null);

  const showNext = () => {
    setActivePhoto((current) => (current + 1) % photos.length);
  };

  const showPrevious = () => {
    setActivePhoto((current) => (current - 1 + photos.length) % photos.length);
  };

  return (
    <section className="gallery-section" id="galerie">
      <SEO
        title="Galerie photos - L'univers KAS GOLD"
        description="Découvrez la galerie KAS GOLD : des motos, des moments de passion et des expériences partagées par notre communauté."
        path="/gallerie"
      />
      <div className="gallery-container">
        {/* En-tête */}
        <motion.div
          className="gallery-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="gallery-heading">
            <span className="gallery-eyebrow">LA COMMUNAUTÉ KAS GOLD</span>

            <h2>
              Nos motos,
              <br />
              <span>vos histoires.</span>
            </h2>
          </div>

          <p className="gallery-description">
            Découvrez KAS GOLD à travers les moments, les rencontres et les
            expériences de ceux qui partagent notre passion pour la moto.
          </p>
        </motion.div>

        {/* Galerie */}
        <motion.div
          className="gallery-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              className={`gallery-item gallery-item-${index + 1}`}
              variants={photoVariants}
              onClick={() => setActivePhoto(index)}
              aria-label={`Afficher la photo : ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} />

              <div className="gallery-item-overlay">
                <span>{photo.caption}</span>
                <span className="gallery-item-icon">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Pied de section */}
        <motion.div
          className="gallery-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>QUELQUES INSTANTS DE NOTRE UNIVERS</span>
          <span className="gallery-count">0{photos.length} PHOTOS</span>
        </motion.div>
      </div>
      {/* Visionneuse */}
      <AnimatePresence>
        {activePhoto !== null && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Fermer"
            >
              <X size={26} />
            </button>

            <button
              className="lightbox-arrow lightbox-previous"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Photo précédente"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.div
              className="lightbox-content"
              key={activePhoto}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[activePhoto].src}
                alt={photos[activePhoto].alt}
              />

              <div className="lightbox-caption">
                <span>{photos[activePhoto].caption}</span>
                <span>
                  {String(activePhoto + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>

            <button
              className="lightbox-arrow lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Photo suivante"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
