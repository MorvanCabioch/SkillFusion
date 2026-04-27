// Ce fichier contient la logique métier liée aux cours
// Ici, on utilise le modèle Sequelize Lesson pour récupérer
// les données depuis la base de données

import { Lesson, Category } from '../../models/index.js';

// Fonction pour récupérer tous les cours
export async function getAllLessons(req, res) {
	try {
		// Récupération de tous les cours avec leur catégorie liée via la base de données
		const lessons = await Lesson.findAll({
			include: [
				{
					model: Category,
					as: 'category',
					attributes: ['name'] // on ne récupère que le nom de la catégorie
				}
			]
		});
		

		// On renvoie la liste des cours
		res.status(200).json(lessons);
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la récupération des cours'
		});
	}
}

// Fonction pour récupérer un cours selon son id
export async function getLessonById(req, res) {
	try {
		// On récupère l'id depuis les paramètres de l'URL
		const id = Number(req.params.id);

		// On cherche le cours correspondant dans la base
		const lesson = await Lesson.findByPk(id);

		// Si le cours n'existe pas, on renvoie une erreur 404
		if (!lesson) {
			return res.status(404).json({
				error: 'Cours introuvable'
			});
		}

		// Sinon on renvoie le cours trouvé
		res.status(200).json(lesson);
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la récupération du cours'
		});
	}
}

// Fonction pour créer un nouveau cours
export async function createLesson(req, res) {
	try {
		// On récupère les données envoyées dans le body
		const { title, image, description, difficulty, video_link, creator_id, category_id } = req.body;
		console.log('Données reçues pour la création du cours :', req.body);

		// Vérification simple des champs obligatoires
		if (!title || !description || !difficulty || !video_link) {
			return res.status(400).json({
				error: 'Les champs title, description, difficulty et video_link sont obligatoires'
			});
		}

		// Création du nouveau cours dans la base
		const newLesson = await Lesson.create({
			title,
			image,
			description,
			difficulty,
			video_link,
            creator_id,
            category_id
		});

		// On renvoie le cours créé avec le statut 201
		res.status(201).json(newLesson);
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la création du cours'
		});
	}
}

// Fonction pour modifier un cours existant
export async function updateLesson(req, res) {
	try {
		// On récupère l'id dans l'URL
		const id = Number(req.params.id);

		// On récupère les nouvelles données dans le body
		const { title, image, description, difficulty, video_link } = req.body;

		// On cherche d'abord le cours dans la base
		const lesson = await Lesson.findByPk(id);

		// Si le cours n'existe pas
		if (!lesson) {
			return res.status(404).json({
				error: 'Cours introuvable'
			});
		}

		// Mise à jour du cours
		await lesson.update({
			title,
			image,
			description,
			difficulty,
			video_link
		});

		// On renvoie la réponse
		res.status(200).json({
			message: `Le cours ${id} a bien été mis à jour`,
			data: lesson
		});
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la mise à jour du cours'
		});
	}
}

// Fonction pour supprimer un cours
export async function deleteLesson(req, res) {
	try {
		// On récupère l'id du cours à supprimer
		const id = Number(req.params.id);

		// On cherche le cours dans la base
		const lesson = await Lesson.findByPk(id);

		// Si le cours n'existe pas
		if (!lesson) {
			return res.status(404).json({
				error: 'Cours introuvable'
			});
		}

		// Suppression du cours
		await lesson.destroy();

		// On renvoie un message de confirmation
		res.status(200).json({
			message: `Le cours ${id} a bien été supprimé`
		});
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la suppression du cours'
		});
	}
}