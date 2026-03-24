// On importe Router depuis Express
import { Router } from 'express';


// On import les fonctions du controller liées à l'auth
import { register, login, getMe } from '../controllers/authController.js';

// On crée une instance du router
const router = Router();

router.post('/register', register);

// Route pour connecter un utilisateur
router.post('/login', login);

// Route pour récupérer les infos de l'utilisateur connecté
router.get('/me', getMe);

// On exporte le router
export default router;
