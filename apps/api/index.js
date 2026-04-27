// On réalise les imports utile a notre fichier index.js

// On charge la config des fichiers .env
import "dotenv/config";
// On importe express
import express from "express";
// On importe cors
import cors from "cors";
// Import de XSS pour éviter les injections dans les champs textes
import { xss } from "express-xss-sanitizer";

// On importe les routers
import authRouter from './app/routers/authRouter.js';
import categoryRouter from './app/routers/categoryRouter.js';
import lessonRouter from './app/routers/lessonRouter.js';
import usersRouter from "./app/routers/usersRouter.js"


// On met ici on met en place l'application back

const app = express();

const PORT = process.env.PORT || 3000;


// On met ici nos middelwares
// L'app cors
app.use(cors());
// permet a express de lire les donnés json (Autoriser à envoyer des requêtes get,patch... )
app.use(express.json());
// Protection contre les injections 
app.use(xss());

// On met en place les routes
// Route de test
app.get("/", (req, res) => {
    res.send(`Hello world`); 
});

  // Routes principales
app.use('/auth', authRouter);
app.use('/categories', categoryRouter);
app.use('/lessons', lessonRouter);
app.use('/', usersRouter)

// Middleware 404
app.use((req, res) => {
	res.status(404).json({ error: 'Route not found' });
});

// on démarre l'app en le mettant sur le port prédéfini dans le fichier .env ou si il n'est pas renseigné il prendra le port 3000 
app.listen(PORT, () => {
    console.log(`Le serveur tourne sur le port ${PORT}`);
});