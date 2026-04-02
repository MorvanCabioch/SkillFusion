// On importe Router depuis Express
import { Router } from 'express';
import {authenticateToken} from '../middlewares/authMiddleware.js';


// On import les fonctions du controller liées à l'auth
import { getVideosByCreator } from '../controllers/authController.js';

const router = Router();

// Route pour récupéré les lessons créé par un user pour alimenter la page myVideos

router.get('/users/:id/myLessons', authenticateToken, getVideosByCreator)

export default router;
