// On importe Router depuis Express
import { Router } from 'express';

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
router.get('/:id', getLessonById);

// Route pour créer un nouveau cours
router.post('/', createLesson);

// Route pour modifier un cours
router.patch('/:id', updateLesson);

// Route pour supprimer un cours
router.delete('/:id', deleteLesson);

// On exporte le router
export default router;