/*Ce fichier contient la logique métier liée aux catégories
Ici, on utilise le modèle Sequelize Category pour récupérer
les données depuis la base de données */

//import du modele Category
//import { Category } from '../../models/category.model.js';

//fonction de récuperation de toutes les Categories
export async function getAllCategories(req, res) {
    try {
        //recupération des categories via la base de donnée
        //const categories = await Category.findAll();

        	// Données temporaires en attendant le branchement avec la base
		const categories = [
			{ id: 1, name: 'Électricité' },
			{ id: 2, name: 'Menuiserie' },
			{ id: 3, name: 'Décoration' },
			{ id: 4, name: 'Jardinage' }
		];

        //on renvoie les catégories au format JSON
        res.status(200).json(categories);
    } catch (error) {
        //en cas d'erreur, affichage dans la console
        console.error(error);
        //renvoie d'erreur au client
        res.status(500).json({
            error: 'Erreur serveur lors de la récupération des catégories'
        });
    }
}

//fonction de récuperation de catégorie selon ID
export async function getCategoryById(req, res) {
    try {
        //On récupère l'id dans les params de l'URL
        const id = Number(req.params.id);

        // on cherche la catégorie correspondante dans la base
        //const category = await Category.findByPk(id);


		// Données temporaires 
		const categories = [
			{ id: 1, name: 'Électricité' },
			{ id: 2, name: 'Menuiserie' },
			{ id: 3, name: 'Décoration' },
			{ id: 4, name: 'Jardinage' }
		];
		// On cherche la catégorie correspondante
		const category = categories.find((category) => category.id === id);
        // si aucune catégorie trouvée, renvoie d'une 404
        if(!category) {
            return res.status(404).json({
                error: 'Catégorie introuvable'
            });
        }

        // sinon on renvoie la catégorie trouvée
        res.status(200).json(category);
    } catch (error) {
        //en cas d'erreur server
        console.error(error);
        res.status(500).json({
            error: 'Erreur serveur lors de la récupération de la catégorie'
        });
    }
}
