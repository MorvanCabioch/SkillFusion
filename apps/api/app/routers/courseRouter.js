// On importe Router depuis Express
import { Router } from 'express';

// On importe les fonctions du controller liées aux cours
import {
	getAllCourses,
	getCourseById,
	createCourse,
	updateCourse,
	deleteCourse
} from '../controllers/courseController.js';

// on crée une instance du router
const router = Router();
// Route pour récupérer tous les cours
router.get('/', getAllCourses);

// Route pour récupérer un cours selon son id
router.get('/:id', getCourseById);

// Route pour créer un nouveau cours
router.post('/', createCourse);

// Route pour modifier un cours
router.patch('/:id', updateCourse);

// Route pour supprimer un cours
router.delete('/:id', deleteCourse);

// On exporte le router
export default router;