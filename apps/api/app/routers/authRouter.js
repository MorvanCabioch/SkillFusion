// On importe Router depuis Express
import { Router } from 'express';


// On import les fonctions du controller liées à l'auth
import { register, login, getUserById, updateUser, updatePassword, getVideosByCreator } from '../controllers/authController.js';

// On crée une instance du router
const router = Router();

router.post('/register', register);

// Route pour connecter un utilisateur
router.post('/login', login);

// Route pour récupérer les infos de l'utilisateur connecté
//router.get('/me', getMe);

// Route pour modifier le profil utilisateur
router.patch('/users/:id', updateUser);

// Route pour changer le mot de passe d'un utilisateur
router.patch('/users/:id/password', updatePassword);

// Route pour récupérer les infos d'un utilisateur par son id
router.get('/users/:id', getUserById);



// On exporte le router
export default router;
