
import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "./HeaderHero.css";

const motorcycles = [
  {
    id: 1,
    category: "MOTO TOUT-TERRAIN",
    name: "KAS GOLD",
    model: "KX 600",
    description:
      "Découvrez une moto conçue pour vous accompagner sur différents terrains.",
    image: "/images/motos/image1.png",
    accent: "#D62828",
    link: "#contact",
  },
  {
    id: 2,
    category: "MOTO URBAINE",
    name: "BAWILO",
    model: "KC 150",
    description:
      "Un design moderne et une silhouette affirmée pour vos déplacements.",
    image: "/images/motos/image5.png",
    accent: "#1769D2",
    link: "#contact",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentMoto = motorcycles[activeSlide];

  const nextSlide = () => {
    setActiveSlide(
      (prev) => (prev + 1) % motorcycles.length
    );
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) =>
        (prev - 1 + motorcycles.length) % motorcycles.length
    );
  };

  return (
    <section className="hero-section" id="accueil">

      <div
        className="hero-container"
        style={{
          "--hero-accent": currentMoto.accent,
        }}
      >

        {/* HERO CONTENT */}
        <div className="hero-content" key={currentMoto.id}>

          <span className="hero-category">
            <span className="category-line"></span>
            {currentMoto.category}
          </span>

          <h1>
            {currentMoto.name}
            <span>{currentMoto.model}</span>
          </h1>

          <p className="hero-description">
            {currentMoto.description}
          </p>

          <div className="hero-actions">
            <a href={currentMoto.link} className="hero-cta">
              DÉCOUVRIR CE MODÈLE

              <span className="cta-arrow">
                <ArrowRight size={19} />
              </span>
            </a>
          </div>

          <div className="hero-model-counter">
            <span>
              0{activeSlide + 1}
            </span>

            <span className="counter-divider"></span>

            <span>
              0{motorcycles.length}
            </span>

            <span className="counter-label">
              MODÈLES
            </span>
          </div>

        </div>

        {/* MOTORCYCLE IMAGE */}
        <div
          className="hero-visual"
          key={`image-${currentMoto.id}`}
        >

          <div className="hero-image-wrapper">
            <img
              src={currentMoto.image}
              alt={`${currentMoto.name} ${currentMoto.model}`}
              className="hero-motorcycle"
            />
          </div>

          <span className="hero-watermark">
            {currentMoto.name}
          </span>

        </div>

        {/* SLIDER CONTROLS */}
        <div className="hero-slider-controls">

          <button
            onClick={prevSlide}
            aria-label="Moto précédente"
            className="slider-arrow"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="slider-indicators">
            {motorcycles.map((moto, index) => (
              <button
                key={moto.id}
                onClick={() => setActiveSlide(index)}
                className={`slider-dot ${
                  activeSlide === index ? "active" : ""
                }`}
                aria-label={`Afficher ${moto.name}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Moto suivante"
            className="slider-arrow"
          >
            <ChevronRight size={20} />
          </button>

        </div>

        {/* SCROLL INDICATOR */}
        <span className="hero-scroll">
          DÉFILER ↓
        </span>

      </div>
    </section>
  );
}
