// Import du modèle User Sequelize
import { User } from '../../models/user.model.js';

// Fonction pour inscrire un utilisateur
export async function register(req, res) {
	try {
		// Récupération des données envoyées dans le body
		const { username, mail, password, image, role } = req.body;

		// Vérification des champs obligatoires
		if (!username || !mail || !password) {
			return res.status(400).json({
				error: 'username, mail et password sont obligatoires'
			});
		}

		// Vérification si un utilisateur existe déjà avec cet email
		const existingUser = await User.findOne({
			where: { mail }
		});

		if (existingUser) {
			return res.status(409).json({
				error: 'Utilisateur déjà existant'
			});
		}

		// Création du nouvel utilisateur en base de données
		const newUser = await User.create({
			username,
			mail,
			password,
			image: image || "#", // valeur par défaut si non fournie
			role: role || "user" // rôle par défaut
		});

		// Réponse de succès
		res.status(201).json({
			message: 'Utilisateur inscrit avec succès',
			data: newUser
		});

	} catch (error) {
		// Gestion des erreurs serveur
		console.error(error);
		res.status(500).json({
			error: "Erreur serveur lors de l'inscription"
		});
	}
}

// Fonction pour connecter un utilisateur
export async function login(req, res) {
	try {
		// Récupération des données envoyées
		const { mail, password } = req.body;

		// Vérification des champs obligatoires
		if (!mail || !password) {
			return res.status(400).json({
				error: 'mail et password sont obligatoires'
			});
		}

		// Recherche de l'utilisateur en base
		const user = await User.findOne({
			where: { mail }
		});

		// Si l'utilisateur n'existe pas
		if (!user) {
			return res.status(404).json({
				error: 'Utilisateur introuvable'
			});
		}

		// Vérification simple du mot de passe 
		if (user.password !== password) {
			return res.status(401).json({
				error: 'Mot de passe incorrect'
			});
		}

		// Réponse de succès
		res.status(200).json({
			message: 'Connexion réussie',
			data: user
		});

	} catch (error) {
		// Gestion des erreurs serveur
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la connexion'
		});
	}
}

// Fonction pour récupérer les informations d'un utilisateur par son id
export async function getUserById(req, res) {
	try {
		// Récupération de l'id depuis les paramètres
		const id = Number(req.params.id);

		// Vérification simple
		if (!id) {
			return res.status(400).json({
				error: "Id invalide"
			});
		}

		// Recherche de l'utilisateur en base
		const user = await User.findByPk(id);

		// Si l'utilisateur n'existe pas
		if (!user) {
			return res.status(404).json({
				error: 'Utilisateur introuvable'
			});
		}

		// On enlève les données sensibles / inutiles
		const { password, role, ...safeUser } = user.dataValues;

		// Retour des données utilisateur
		res.status(200).json(safeUser);

	} catch (error) {
		// Gestion des erreurs serveur
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la récupération du profil'
		});
	}
}