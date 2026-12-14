// Serveur Express d'une application MERN (MongoDB, Express, React, Node)
// Prêt pour un déploiement sur Azure : sert l'API REST ET le build React.
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const User = require("./models/User");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion à MongoDB (MongoDB Atlas en production)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connecté à MongoDB"))
  .catch((err) => console.error("Erreur de connexion MongoDB :", err.message));

// ───────────────────────── API REST ─────────────────────────

// GET : tous les utilisateurs
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST : ajouter un utilisateur
app.post("/api/users", async (req, res) => {
  try {
    const savedUser = await new User(req.body).save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT : modifier un utilisateur par id
app.put("/api/users/:id", async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Utilisateur introuvable" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE : supprimer un utilisateur par id
app.delete("/api/users/:id", async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Utilisateur introuvable" });
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ──────────────── Service du frontend React (production) ────────────────
// En production (Azure), Express sert le build statique de React.
const clientBuildPath = path.join(__dirname, "client", "build");
app.use(express.static(clientBuildPath));

// Toute route non-API renvoie l'app React (routing côté client)
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

// ─────────────────────────── Démarrage ───────────────────────────
// Azure fournit le port via process.env.PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));

module.exports = app;
