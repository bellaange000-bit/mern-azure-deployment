// Modèle Mongoose représentant un utilisateur
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Nom (obligatoire)
    email: { type: String, required: true, unique: true }, // Email unique (obligatoire)
    age: { type: Number }, // Âge (optionnel)
  },
  { timestamps: true } // createdAt / updatedAt automatiques
);

module.exports = mongoose.model("User", userSchema);
