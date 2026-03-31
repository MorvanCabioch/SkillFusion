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
			return res.status(401).json({
				error: 'Utilisateur ou mot de passe incorrect'
			});
		}

		// Vérification simple du mot de passe 
		if (user.password !== password) {
			return res.status(401).json({
				error: 'Utilisateur ou mot de passe incorrect'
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

// Fonction pour changer le mot de passe d'un utilisateur
export async function updatePassword(req, res) {
	try {
		// récupère l'id dans l'url
		const id = Number(req.params.id);

		// récupère les mots de passe envoyés par le front
		const { currentPassword, newPassword } = req.body;

		// vérifie que l'id est valide
		if (!id) {
			return res.status(400).json({
				error: 'Id invalide'
			});
		}

		// vérifie que les champs sont remplis
		if (!currentPassword || !newPassword) {
			return res.status(400).json({
				error: 'Ancien mot de passe et nouveau mot de passe obligatoires'
			});
		}

		// cherche l'utilisateur
		const user = await User.findByPk(id);

		// si user introuvable
		if (!user) {
			return res.status(404).json({
				error: 'Utilisateur introuvable'
			});
		}

		// vérifie l'ancien mot de passe
		// ici on compare en clair car votre auth actuelle est simple
		if (user.password !== currentPassword) {
			return res.status(401).json({
				error: 'Mot de passe actuel incorrect'
			});
		}

		// empêche de remettre exactement le même mot de passe
		if (currentPassword === newPassword) {
			return res.status(400).json({
				error: 'Le nouveau mot de passe doit être différent de l’ancien'
			});
		}

		// met à jour le mot de passe
		user.password = newPassword;

		// sauvegarde en base
		await user.save();

		// réponse succès
		return res.status(200).json({
			message: 'Mot de passe mis à jour avec succès'
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({
			error: 'Erreur serveur lors du changement de mot de passe'
		});
	}
}

// Fonction pour modifier le profil utilisateur
export async function updateUser(req, res) {
	try {
		// récupère l'id dans l'url
		const id = Number(req.params.id);

		// récupère les données envoyées par le front
		const { username, image } = req.body;

		// vérifie que l'id est valide
		if (!id) {
			return res.status(400).json({
				error: 'Id invalide'
			});
		}

		// vérifie qu'au moins une donnée est envoyée
		if (!username && !image) {
			return res.status(400).json({
				error: 'Aucune donnée à modifier'
			});
		}

		// cherche l'utilisateur
		const user = await User.findByPk(id);

		// si l'utilisateur n'existe pas
		if (!user) {
			return res.status(404).json({
				error: 'Utilisateur introuvable'
			});
		}

		// met à jour les champs si envoyés
		if (username) {
			user.username = username;
		}

		if (image) {
			user.image = image;
		}

		// sauvegarde en base
		await user.save();

		// retire les données sensibles / inutiles
		const { password, role, ...safeUser } = user.dataValues;

		// renvoie le user mis à jour
		return res.status(200).json({
			message: 'Profil mis à jour avec succès',
			data: safeUser
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({
			error: 'Erreur serveur lors de la mise à jour du profil'
		});
	}
}