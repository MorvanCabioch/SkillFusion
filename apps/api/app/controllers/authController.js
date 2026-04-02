// Import du modèle User Sequelize
import { User } from '../../models/user.model.js';
import { Lesson } from '../../models/lesson.model.js';
import { Category } from '../../models/category.model.js';
import argon2 from "argon2";
import Joi from "joi";
import jwt from "jsonwebtoken";

// FONCTION INSCRIPTION
// on définis les régles pour les champs à rentrer
export const userRegistrationSchema = Joi.object({
	username: Joi.string().min(4).max(20).pattern(/^[A-Za-z0-9_-]+$/).required().messages({
		// Messages permet de traduire les message d'erreurs de base en Anglais de Joi en Français
		"string.empty": "Le pseudo est obligatoire", // Gère si username non renseigné (username = "")
    "string.min": "Le pseudo ne doit faire au moins 4 caractères", // Lui dis qu'il y'a une limite min de caractères
		"string.max": "Le pseudo ne doit pas dépasser 20 caractères", // Lui dis qu'il y'a une limite max de caractères
		"any.required": "Le pseudo est obligatoire", // Gère si username non fournis dans la requete eviter bug ou forcer la requete a la main avec des outils tiers
    "string.pattern.base": "Le pseudo ne doit contenir que des lettres, chiffres, '_' ou '-' et aucun espace", // Lui dis que les cactères spéciaux ne sont pas autorisés
	}),
	password: Joi.string().min(8).max(30).required().messages({
		// Messages permet de traduire les message d'erreurs de base en Anglais de Joi en Français
		"string.empty": "Le mot de passe est obligatoire", // Gère si password non renseigné (password = "")
		"string.min": "Le mot de passe doit contenir au moins 8 caractères", // Lui dis qu'il y'a une limite min de caractères
		"string.max": "Le mot de passe ne doit pas dépasser 30 caractères", // Lui dis qu'il y'a une limite max de caractères
		"any.required": "Le mot de passe est obligatoire", // Gère si password non fournis dans la requete eviter bug ou forcer la requete a la main avec des outils tiers
	}),

	mail: Joi.string().email().required().messages({
		// Messages permet de traduire les message d'erreurs de base en Anglais de Joi en Français
		"string.empty": "L'email est obligatoire", // Gère si username non renseigné (email = "")
		"string.email": "L'email n'est pas valide", // Verifie que le format de la string est ben un mail
		"any.required": "L'email est obligatoire", // Gère si email non fournis dans la requete eviter bug ou forcer la requete a la main avec des outils tiers
	}),
});
// On récupère le schema de joi et le req.body et on gère les erreurs de champs
export function validateRegister(req, res, next) {
	// On créé une constante qui récupére les errors les values prevenant de joi.
	const { error, value } = userRegistrationSchema.validate(req.body, {
		abortEarly: false, // Sert a ne pas s'arreter la premiere erreur côté joi
		stripUnknown: true, // Sert a gérer si des champs pas définis dans le schema et les enleves
	});
	// Si il y 'a une erreur renvoyer une erreur 400
	if (error) {
		return res.status(400).json({
			error: "Données invalides", // message global d'erreur
			details: error.details.map((detail) => detail.message), // liste des messages d'erreur générés par Joi
		});
	} else {
		// Si les données sont valides, on remplace req.body par les données nettoyées/validées
		req.body = value;

		// On passe au middleware ou controller suivant
		next();
	}
}


// Petite fonction utilitaire pour retirer les données sensibles
function getSafeUser(user) {
	// On récupère les données brutes Sequelize
	const { password, ...safeUser } = user.dataValues;

	// On retourne uniquement les infos autorisées
	return safeUser;
}

// Fonction utilitaire pour générer un JWT
function generateToken(user) {
	return jwt.sign(
		{
			id: user.id,
			mail: user.mail,
		},
		process.env.JWT_SECRET,
		{
			expiresIn: process.env.JWT_EXPIRES_IN || "1d",
		}
	);
}

// Fonction pour inscrire un utilisateur
export async function register(req, res) {
  try {
    // On récupère les infos qu'on veux de req.body
    const { username, mail, password } = req.body;

    // Vérification si un utilisateur existe déjà avec cet username
    const existingUser = await User.findOne({
      where: { username },
    });

    if (existingUser) {
      return res.status(409).json({
        error: "Pseudo déjà utilisé",
      });
    }
    // Vérification si un utilisateur existe déjà avec cet email
    const existingMail = await User.findOne({
      where: { mail },
    });

    if (existingMail) {
      return res.status(409).json({
        error: "Mail déjà utilisé",
      });
    }
    // On hash le password avec argon2
    const hashedPassword = await argon2.hash(password);
    // On créer l'utilisateur dans notre bdd
    const newUser = await User.create({
      username,
      mail,
      password: hashedPassword,
    });
    // Réponse de succès

    // Sert retourne les infos mais pas le mot de passe
    const safeUser = {
      id: newUser.id,
      username: newUser.username,
      mail: newUser.mail,
      image: newUser.image,
    };
    return res.status(201).json({
      message: "Inscription reussi!",
      data: safeUser,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erreur serveur lors de l'inscription",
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

		// Vérification du mot de passe avec argon2
		// password = celui tapé par l'utilisateur
		// user.password = le hash stocké en base
		const isPasswordValid = await argon2.verify(user.password, password);

		if (!isPasswordValid) {
			return res.status(401).json({
				error: 'Utilisateur ou mot de passe incorrect'
			});
		}


		const safeUser = getSafeUser(user);
		const token = generateToken(user);

		// Réponse de succès
		res.status(200).json({
			message: 'Connexion réussie',
			token,
			data: safeUser
		});

	} catch (error) {
		// Gestion des erreurs serveur
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la connexion'
		});
	}
}

// Route /me : récupère l'utilisateur connecté grâce au token
export async function getMe(req, res) {
	try {
		const user = await User.findByPk(req.user.id);

		if (!user) {
			return res.status(404).json({
				error: "Utilisateur introuvable"
			});
		}

		const safeUser = getSafeUser(user);

		return res.status(200).json({
			data: safeUser
		});
	} catch (error) {
		console.error(error);
		return res.status(500).json({
			error: "Erreur serveur lors de la récupération du profil connecté"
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

		// Empêche un utilisateur de voir le profil d’un autre
		if (req.user.id !== id) {
			return res.status(403).json({
				error: "Accès interdit"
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

		// On enlève les données sensibles 
		const safeUser = getSafeUser(user);
		// Retour des données utilisateur
		res.status(200).json({
			data: safeUser
		});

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
		// Vérifie que l'utilisateur connecté modifie bien SON compte
		if (req.user.id !== id) {
			return res.status(403).json({
				error: "Accès interdit"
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

		// Vérifie l'ancien mot de passe avec argon2
		const isCurrentPasswordValid = await argon2.verify(user.password, currentPassword);

		// vérifie l'ancien mot de passe
		
		if (!isCurrentPasswordValid) {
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

		// Hash du nouveau mot de passe avant sauvegarde
		const hashedNewPassword = await argon2.hash(newPassword);

		// met à jour le mot de passe hashé
		user.password = hashedNewPassword;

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

		// Vérifie que l'utilisateur connecté modifie bien SON compte
		if (req.user.id !== id) {
			return res.status(403).json({
				error: "Accès interdit"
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

		// Retire les données sensibles
		const safeUser = getSafeUser(user);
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

// Fonction pour récupéré la liste des video créé par le user  connecté. 
export async function getVideosByCreator(req, res){

	try {
		const userId = Number(req.params.id);
		if (!userId) {
			return res.status(400).json({ error: "Id utilisateur invalide" });
		}

		const lessons = await Lesson.findAll({
			where: { creator_id: userId },
			include: [{ model: Category, as: 'category', attributes: ['name'] }]
		});

		if (!lessons || lessons.length === 0) {
			return res.status(404).json({ message: "Vous n'avez pas encore créé de cours" });
		}

		return res.status(200).json(lessons);
	} catch (error) {
		console.error(error);
		return res.status(500).json({ error: "Erreur serveur lors de la récupération des cours" });
	}
}
