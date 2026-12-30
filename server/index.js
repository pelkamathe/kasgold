import 'dotenv/config'
import express from "express";
import cors from "cors"
import nodemailer from "nodemailer";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const app = express();
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: "Trop de tentatives. Réessayez dans quelques minutes.",
  },
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { nom, email, sujet, message } = req.body;

    if (
      typeof nom !== "string" ||
      typeof email !== "string" ||
      typeof sujet !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        message: "Veuillez remplir correctement tous les champs.",
      });
    }

    const cleanNom = nom.trim();
    const cleanEmail = email.trim();
    const cleanSujet = sujet.trim();
    const cleanMessage = message.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !cleanNom ||
      cleanNom.length > 100 ||
      !emailRegex.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      !cleanSujet ||
      !cleanMessage ||
      cleanMessage.length > 3000
    ) {
      return res.status(400).json({
        message: "Certaines informations sont invalides.",
      });
    }

    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_EMAIL
    ) {
      throw new Error("Configuration e-mail incomplète.");
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Site KAS GOLD" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: cleanEmail,
      subject: `Contact KAS GOLD : ${cleanSujet}`,
      text: `
Nouvelle demande depuis le site KAS GOLD

Nom : ${cleanNom}
E-mail : ${cleanEmail}
Sujet : ${cleanSujet}

Message :
${cleanMessage}
      `,
    });

    return res.status(200).json({
      message: "Message envoyé avec succès.",
    });
  } catch (error) {
    console.error("Erreur d'envoi :", error);

    return res.status(500).json({
      message: "L'envoi a échoué. Veuillez réessayer plus tard.",
    });
  }
});
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Backend KAS GOLD opérationnel"
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
