import { sequelize } from "../models/index.js";

// Suppression des tables existantes pour réinitialisation
console.log("Suppression des tables existantes...")
await sequelize.drop({ cascade: true });

// Création des tables
console.log("Définition des tables...");
await sequelize.sync({ force: true });

// Vérification et affichage de la structure
console.log("Structure de la base de données : ", await sequelize.getQueryInterface().showAllTables());

// Fermeture de la connection
console.log("Migration OK")
await sequelize.close();