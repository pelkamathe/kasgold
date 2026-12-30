import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { AnimatePresence } from "motion/react";
import "./Contact.css";

const initialForm = {
  nom: "",
  email: "",
  sujet: "",
  message: "",
};

const WHATSAPP_NUMBER = "256774472857";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [feedback, setFeedback] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const confirmWhatsApp = () => {
    const texte = `
Bonjour KAS GOLD,

Je souhaite vous contacter.

Nom : ${form.nom}
Email : ${form.email}
Sujet : ${form.sujet}

Message :
${form.message}
  `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      texte,
    )}`;

    window.location.href = whatsappUrl;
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
            Une question sur nos motos ou nos pièces de rechange ? Envoyez-nous
            votre demande. Notre équipe sera ravie de vous renseigner.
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
                <p>Butembo, Rue Président de la République</p>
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

          <form className="contact-form" onSubmit={handleSubmit}>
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
                <option value="Demande d'information">
                  Demande d'information
                </option>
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

            <button type="submit" className="contact-submit">
              Envoyer sur WhatsApp
              <ArrowUpRight size={19} />
            </button>

            {feedback && (
              <p className="contact-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </form>
        </motion.div>
      </div>

<AnimatePresence>
  {showConfirmation && (
    <motion.div
      className="contact-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setShowConfirmation(false)}
    >
      <motion.div
        className="contact-confirmation-modal"
        initial={{ opacity: 0, y: 25, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirmation-icon">
          <Mail size={25} />
        </div>

        <span className="confirmation-eyebrow">
          AVANT DE CONTINUER
        </span>

        <h3>Votre message sera lu par notre équipe.</h3>

        <p>
          Le message que vous allez envoyer sera transmis à
          l'équipe KAS GOLD et pourra être consulté par ses membres.
          Assurez-vous d'avoir bien expliqué votre demande et
          d'avoir indiqué toutes les informations nécessaires.
        </p>

        <div className="confirmation-actions">
          <button
            type="button"
            className="confirmation-cancel"
            onClick={() => setShowConfirmation(false)}
          >
            Non, modifier
          </button>

          <button
            type="button"
            className="confirmation-continue"
            onClick={confirmWhatsApp}
          >
            Oui, continuer
            <ArrowUpRight size={17} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </section>
  );
}
