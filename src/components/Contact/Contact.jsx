
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import "./Contact.css";

const initialForm = {
  nom: "",
  email: "",
  sujet: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Une erreur est survenue.");
      }

      setStatus("success");
      setFeedback("Votre message a bien été envoyé. Merci de nous avoir contactés !");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error.message || "Impossible d'envoyer votre message. Réessayez plus tard."
      );
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-eyebrow">CONTACT / KAS GOLD</span>

          <h2>
            Parlons de votre
            <span> prochain projet.</span>
          </h2>

          <p className="contact-description">
            Une question sur nos motos ou nos pièces de rechange ?
            Envoyez-nous votre demande. Notre équipe sera ravie
            de vous renseigner.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Mail size={19} />
              </span>
              <div>
                <span className="contact-detail-label">E-MAIL</span>
                <p>kasgold@gmail.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Phone size={19} />
              </span>
              <div>
                <span className="contact-detail-label">TÉLÉPHONE</span>
                <p>+243978772684</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MapPin size={19} />
              </span>
              <div>
                <span className="contact-detail-label">LOCALISATION</span>
                <p>Butembo, Rue President de la Republique</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-form-heading">
            <h3>Envoyez-nous un message.</h3>
            <p>Les champs sont obligatoires.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} id="contact">
            <div className="contact-field">
              <label htmlFor="contact-nom">Votre nom</label>
              <input
                id="contact-nom"
                name="nom"
                type="text"
                placeholder="Ex. : Mumbere Mathe"
                value={form.nom}
                onChange={handleChange}
                maxLength={100}
                autoComplete="name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Votre adresse e-mail</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="exemple@email.com"
                value={form.email}
                onChange={handleChange}
                maxLength={254}
                autoComplete="email"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-sujet">Objet de votre demande</label>
              <select
                id="contact-sujet"
                name="sujet"
                value={form.sujet}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez un sujet</option>
                <option value="Achat d'une moto">Achat d'une moto</option>
                <option value="Pièces de rechange">Pièces de rechange</option>
                <option value="Demande d'information">Demande d'information</option>
                <option value="Autre demande">Autre demande</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Votre message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Expliquez-nous votre besoin..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                maxLength={3000}
                required
              />
              <span className="contact-counter">
                {form.message.length}/3000
              </span>
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "loading"}
            >
              {status === "loading"
                ? "Envoi en cours..."
                : "Envoyer le message"}
              <ArrowUpRight size={19} />
            </button>

            {feedback && (
              <p
                className={`contact-feedback ${status}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
