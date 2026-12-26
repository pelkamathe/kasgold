
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function MotorcycleCard({ moto }) {
  return (
    <motion.article
      className="motorcycle-card"
      style={{ "--card-accent": moto.accent }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
    >
      <div className="motorcycle-image">
        <span className="motorcycle-category">
          {moto.category}
        </span>

        <motion.img
          src={moto.image}
          alt={`${moto.name} ${moto.model}`}
          whileHover={{
            scale: 1.06,
            transition: { duration: 0.5 },
          }}
        />

        <span className="motorcycle-number">
          {String(moto.id).padStart(2, "0")}
        </span>
      </div>

      <div className="motorcycle-info">

        <div className="motorcycle-title">
          <div>
            <h3>{moto.name}</h3>
            <span>{moto.model}</span>
          </div>

          <span className="motorcycle-accent"></span>
        </div>

        <p>{moto.description}</p>

        <a
          href={`/nos-motos/${moto.id}`}
          className="motorcycle-link"
        >
          Découvrir ce modèle

          <span>
            <ArrowUpRight size={17} />
          </span>
        </a>

      </div>
    </motion.article>
  );
}
