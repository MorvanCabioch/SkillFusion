// On importe Router depuis Express
import { Router } from 'express';

// On crée une instance du router
const router = Router();

// Route de test pour l'inscription
router.post('/register', (req, res) => {
	res.json({ message: 'Route register OK' });
});

// Route de test pour la connexion
router.post('/login', (req, res) => {
	res.json({ message: 'Route login OK' });
});

// On exporte le router
export default router;