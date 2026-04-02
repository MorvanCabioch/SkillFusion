// on importe router depuis Express
import { Router } from "express";
import {authenticateToken} from '../middlewares/authMiddleware.js';

// On import les fonctions du controller liées aux catégories
import{ getAllCategories, getCategoryById } from "../controllers/categoryController.js";

// on crée une instance de router
const router = Router();


// Route pour récupérer toutes les catégories

router.get('/', getAllCategories);

// Route pour récuperer une seul caté via son id
router.get('/:id', getCategoryById);

// On exporte le router
export default router;

