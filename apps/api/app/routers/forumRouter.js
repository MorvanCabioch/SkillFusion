// On importe Router depuis Express
import { Router } from 'express';

// On crée une instance du router
const router = Router();

// Route de test pour les posts du forum
router.get('/posts', (req, res) => {
	res.json({ message: 'Route forum OK' });
});

// On exporte le router
export default router;