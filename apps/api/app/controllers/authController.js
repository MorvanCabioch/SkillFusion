/* Ce fichier contient la logique métier liée à l'authentification
Ici, on utilise des réponses temporaires en attendant la vraie auth
*/

// Fonction pour inscrire un user
export async function register(req, res) {
    try {
        //on récup les données du body
        const { firstname, lastname, email, password } = req.body;

        //verif basique
        if (!firstname || !lastname || !email || !password)  {
            return res.status(400).json({
                error: 'Tous les champs firstname, lastname, email et password sont obligatoires'
            });
        }
        // On simule la création d'un user
        const newUser = {
            id: 1,
            firstname,
            lastname,
            email
        };
        // renvoie d'un réponse de succès
        res.status(201).json({
            message: 'Utilisateur inscrit avec succès',
            data: newUser
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Erreur serveur lors de l'inscritpion"
        });
    }
}

// Fonction pour connecter un utilisateur
export async function login(req, res) {
    try {
        // on récup les données du body
        const { email, password } = req.body;

        // verif simple
        if (!email || !password) {
            return res.status(400).json({
                error: 'Les champs email et password sont obligatoires'
            });
        }

        // Simulation de connexion réussie
        res.status(200).json({
            message: 'Connexion réussie',
            data: {
                id: 1,
                email,
                role: 'student',
                token: 'fake-jwt-token'
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Erreur serveur lors de la connexion'
        });
    }
}

// Fonction pour récupérer les infos de l'utilisateur connecté
export async function getMe(req, res) {
    try {
        // Réponse temporaire
        res.status(200).json({
            id: 1,
            firstname: 'Arthur',
            lastname: 'Duke',
            email: 'arthur.duke@test.com',
            role: 'student'
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Erreur serveur lors de la récupération du profil'
        });
    }
}
