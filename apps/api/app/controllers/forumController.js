//logique métier liée au forum
// données temporaires

// Fonction pour récupérer tous les posts du forum
export async function getAllPosts(req, res) {
    try {
        // Données temporaires
        const posts = [
			{ id: 1, title: 'Comment poser une étagère ?', author: 'Lucas' },
			{ id: 2, title: 'Quel bois choisir pour une table ?', author: 'Emma' }
		];

        // On renvoie la liste des posts
        res.status(200).json(posts);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Erreur serveur lors de la récupération du post'
        });
    }
}
// Fonction pour récupérer un post selon son id
export async function getPostById(req, res) {
	try {
		const id = Number(req.params.id);

		const posts = [
			{ id: 1, title: 'Comment poser une étagère ?', content: 'J’ai besoin d’aide', author: 'Lucas' },
			{ id: 2, title: 'Quel bois choisir pour une table ?', content: 'Je voudrais fabriquer une table basse', author: 'Emma' }
		];

		const post = posts.find((post) => post.id === id);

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
// Fonction pour créer un post
export async function createPost(req, res) {
    try {
        // on récupere les données envoyées
        const { title, content, author} = req.body;

        // verif basic
        if(!title || !content || !author) {
            return res.status(400).json({
                error: 'les différent champs sont obligatoires'
            });
        }
    // On simule la création d'un post
        const newPost = {
            id: 3,
            title,
            content,
            author
        };

        // On renvoie le nouveau post
        res.status(201).json(newPost);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Erreur serveur lors de la création du post'
        });
    }
}

// Fonction pour créer un commentaire sur un post
export async function createComment(req, res) {
    try {
        // On récupère l'id du post dans l'URL
		const postId = Number(req.params.id);

		// On récupère les données du commentaire
		const { content, author } = req.body;

		// Vérification simple
		if (!content || !author) {
			return res.status(400).json({
				error: 'Les champs content et author sont obligatoires'
			});
		}

        // On simule la création d'un commentaire créé
        const newComment = {
            id: 1,
            postId,
            content,
            author
        };
        // On renvoie le commentaire créé
		res.status(201).json(newComment);
	} catch (error) {
		console.error(error);

		res.status(500).json({
			error: 'Erreur serveur lors de la création du commentaire'
		});
	}
}

