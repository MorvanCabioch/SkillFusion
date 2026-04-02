// On importe Router depuis Express
import { Router } from 'express';


// On import les fonctions du controller liées à l'auth
import { register, login, getUserById, updateUser, updatePassword, getVideosByCreator } from '../controllers/authController.js';

const router = Router();

// Route pour récupéré les lessons créé par un user pour alimenter la page myVideos

router.get('/users/:id/myLessons', getVideosByCreator)

export default router;
