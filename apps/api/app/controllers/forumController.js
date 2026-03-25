// Ce fichier contient la logique métier liée au forum
// On utilise Sequelize pour interagir avec la base de données

import { ForumPost } from '../../models/forum-post.model.js';
import { ForumComment } from '../../models/forum-comment.model.js';

// Récupérer tous les posts
export async function getAllPosts(req, res) {
	try {
		const posts = await ForumPost.findAll();

		res.status(200).json(posts);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la récupération des posts'
		});
	}
}

// Récupérer un post avec ses commentaires
export async function getPostById(req, res) {
	try {
		const id = Number(req.params.id);

		const post = await ForumPost.findByPk(id, {
			include: [
				{
					model: ForumComment,
					as: 'forumComments'
				}
			]
		});

		if (!post) {
			return res.status(404).json({
				error: 'Post introuvable'
			});
		}

		res.status(200).json(post);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la récupération du post'
		});
	}
}

// Créer un post
export async function createPost(req, res) {
	try {
		const { message, user_id } = req.body;

		if (!message || !user_id) {
			return res.status(400).json({
				error: 'Les champs message et user_id sont obligatoires'
			});
		}

		const post = await ForumPost.create({
			message,
			user_id
		});

		res.status(201).json(post);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la création du post'
		});
	}
}

// Créer un commentaire
export async function createComment(req, res) {
	try {
		const postId = Number(req.params.id);
		const { message, user_id } = req.body;

		if (!message || !user_id) {
			return res.status(400).json({
				error: 'Les champs message et user_id sont obligatoires'
			});
		}

		const comment = await ForumComment.create({
			message,
			user_id,
			post_id: postId
		});

		res.status(201).json(comment);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			error: 'Erreur serveur lors de la création du commentaire'
		});
	}
}