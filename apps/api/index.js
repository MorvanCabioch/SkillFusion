// On réalise les imports utile a notre fichier index.js

// On charge la config des fichiers .env
import "dotenv/config";
// On importe express
import express from "express";
// On importe cors
import cors from "cors";

// On met ici on met en place l'application back

const app = express();

const PORT = process.env.PORT || 3000;


// On met ici nos middelwares
// L'app cors
app.use(cors());
// permet a expressd e lire les donnés json (Autoriser à envoyer des requêtes get,patch... )
app.use(express.json());

// On met en place les routes
// Route de test
app.get("/", (req, res) => {
    res.send(`Hello world`); 
  });

// on démarre l'app en le mettant sur le port prédéfini dans le fichier .env ou si il n'est pas renseigné il prendra le port 3000 
app.listen(PORT, () => {
    console.log(`Le serveur tourne sur le port ${PORT}`);
});