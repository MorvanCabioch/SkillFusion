// On importe Router depuis Express
import { Router } from 'express';
import {authenticateToken} from '../middlewares/authMiddleware.js';


// On import les fonctions du controller liées à l'auth
import { register, login, getUserById, updateUser, updatePassword, getMe } from '../controllers/authController.js';

// On import le middleware d'authentification
import { authenticateToken } from '../middlewares/authMiddleware.js';

// On crée une instance du router
const router = Router();

router.post('/register', register);

// Route pour connecter un utilisateur
router.post('/login', login);

// Route pour récupérer les infos de l'utilisateur connecté
router.get('/users/me', authenticateToken, getMe);

// Route pour modifier le profil utilisateur
router.patch('/users/:id', authenticateToken, updateUser);

// Route pour changer le mot de passe d'un utilisateur
router.patch('/users/:id/password', authenticateToken, updatePassword);

// Route pour récupérer les infos d'un utilisateur par son id
router.get('/users/:id', authenticateToken, getUserById);

// On exporte le router
export default router;
