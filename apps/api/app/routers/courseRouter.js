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


// Route pour récupérer tous les cours
// GET /courses
router.get('/', getAllCourses);

// Route pour récupérer un cours selon son id
// GET /courses/:id
router.get('/:id', getCourseById);

// Route pour créer un nouveau cours
// POST /courses
router.post('/', createCourse);

// Route pour modifier un cours
// PATCH /courses/:id
router.patch('/:id', updateCourse);

// Route pour supprimer un cours
// DELETE /courses/:id
router.delete('/:id', deleteCourse);

// On exporte le router
export default router;