// On importe Router depuis Express
import { Router } from 'express';
import {authenticateToken} from '../middlewares/authMiddleware.js';

// On importe les fonctions du controller liées aux cours
import {
	getAllLessons,
	getLessonById,
	createLesson,
	updateLesson,
	deleteLesson
} from '../controllers/lessonController.js';

// on crée une instance du router
const router = Router();
// Route pour récupérer tous les cours
router.get('/', getAllLessons);

// Route pour récupérer un cours selon son id
router.get('/:id', authenticateToken, getLessonById);

// Route pour créer un nouveau cours
router.post('/', authenticateToken, createLesson);

// Route pour modifier un cours
router.patch('/:id', authenticateToken, updateLesson);

// Route pour supprimer un cours
router.delete('/:id', authenticateToken, deleteLesson);

// On exporte le router
export default router;