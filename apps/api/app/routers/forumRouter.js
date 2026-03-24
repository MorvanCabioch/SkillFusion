// On importe Router depuis Express
import { Router } from 'express';

// On importe les fonctions du controller liées au forum
import {
	getAllPosts,
	getPostById,
	createPost,
	createComment
} from '../controllers/forumController.js';

// On crée une instance du router
const router = Router();


// Fichier contenant les routes liées au forum

// Route pour récuperer tous les posts
router.get('/posts', getAllPosts);

// Route pour récuperer un post par Id
router.get('/posts/:id', getPostById);

// Route pour créer un nouveau post
router.post('/posts', createPost);

// Router pour ajouter un commentaire à un post
router.post('/posts/:id/comments', createComment);


// On exporte le router
export default router;