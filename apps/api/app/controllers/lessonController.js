// Ce fichier contient la logique métier liée aux cours
// Pour le moment, on utilise des données temporaires
// Plus tard, elles seront remplacées par les modèles Sequelize

// Fonction pour récupérer tous les cours
export async function getAllLessons(req, res) {
	try {
		// Données temporaires
		const lessons = [
			{ id: 1, title: 'Construire une table', level: 'Débutant', category: 'Menuiserie' },
			{ id: 2, title: 'Poser du carrelage', level: 'Intermédiaire', category: 'Carrelage' },
			{ id: 3, title: 'Installer une étagère murale', level: 'Débutant', category: 'Bricolage' }
		];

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

		// Données temporaires
		const lessons = [
			{ id: 1, title: 'Construire une table', level: 'Débutant', category: 'Menuiserie' },
			{ id: 2, title: 'Poser du carrelage', level: 'Intermédiaire', category: 'Carrelage' },
			{ id: 3, title: 'Installer une étagère murale', level: 'Débutant', category: 'Bricolage' }
		];

		// On cherche la leçon correspondante
		const lesson = lessons.find((lesson) => lesson.id === id);

		// Si la leçon n'existe pas, on renvoie une erreur 404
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
		const { title, level, category } = req.body;

		// Vérification simple des champs obligatoires
		if (!title || !level || !category) {
			return res.status(400).json({
				error: 'Tous les champs title, level et category sont obligatoires'
			});
		}

		// Création d'un faux nouvel objet
		const newLesson = {
			id: 4,
			title,
			level,
			category
		};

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
		const { title, level, category } = req.body;

		// On simule la mise à jour
		const updatedLesson = {
			id,
			title,
			level,
			category
		};

		// On renvoie la réponse
		res.status(200).json({
			message: `Le cours ${id} a bien été mis à jour`,
			data: updatedLesson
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

