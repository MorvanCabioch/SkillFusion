<script>
// Initialisation des variables pour remplir le formulaire
    let id ;
    let title = '';
    let description = '';
    let category = '';
    let difficulty = '';
    let videoFile = null;
    let vimeoToken = import.meta.env.VITE_VIMEO_TOKEN;

    // Récupération du fichier du formulaire
    function handleFileChange (event){
        videoFile=event.target.files[0];
    }

    async function handleSubmit (event){
        event.preventDefault();
        // alert pour signifier de charger un fichier video
        if (!videoFile){
            alert('Veuillez sélectionner un fichier vidéo.');
        return;
        }

        try{
        // utilisation de la méthode POST de viméo 
        // Création de la page qui hebergera la video sur vimeo

        const vimeoResponse = await fetch("https://api.vimeo.com/me/videos", {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${vimeoToken}`,
                'Content-Type': 'application/json',
                'Accept': 'application/vnd.vimeo.*+json;version=3.4',
            },
            body: JSON.stringify({
                upload: {
                    approach: 'post',
                    redirect: 'manual',  
                },
                "name": "My Video",
                "privacy": { "view": "anybody" }
            }),
        });
        console.log("vimeoResponse", vimeoResponse);
        console.log("vimeoResponse link", vimeoResponse.link)

        // Erreur Vimeo de creation de la page d'hebergement de la video
        if (!vimeoResponse.ok) {
            throw new Error(`Erreur lors de la création du placeholder Vimeo : ${vimeoResponse.statusText}`);
        };

        // Stockage de la réponse de vimeo dans create data et extraction de l'url vimeo de la video
        const createData = await vimeoResponse.json();
        const uploadLink = createData.upload.upload_link;

        // Préparation du formulaire
        const formData = new FormData();
        formData.append('file_data', videoFile);

        // Envoi du formulaire en specifiant l'url créé par le premier appel et en envoyant le fichier.

        const uploadResponse = await fetch(uploadLink, {
            method: 'POST',
            body: formData,
            redirect: 'follow',  
        });
        console.log("uploadResponse", uploadResponse)
        if (!uploadResponse.ok) {
            throw new Error(`Erreur lors de l'upload Vimeo : ${uploadResponse.statusText}`);
        }

        // Récupération de l'URL de la vidéo complète
        const videoLink = createData.link;  
        console.log("videoLink", videoLink)


        // Construction de l'objet à envoyé à notre api Back
        const lessonData = {
            title: title,
            description: description,
            difficulty: difficulty,
            video_link: videoLink,
        };

        // Envoyer l'objet lesson à noter api
        const lessonResponse = await fetch('http://localhost:3000/lessons', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(lessonData),
        });

        // Gestion en cas d'erreur API interne

        if (lessonResponse.ok) {
            const newLesson = await lessonResponse.json();
            console.log('Leçon créée avec succès :', newLesson);
            // Optionnel : rediriger ou afficher un message
            // window.location.href = '/lessons';
        } else {
            const error = await lessonResponse.json();
            console.error('Erreur lors de la création de la leçon :', error);
        }

        }catch(error){
            console.error('Erreur :', error);
        alert('Une erreur est survenue : ' + error.message);
        }
    }

</script>

<!-- html -->


<main class="create-lesson-page">
    <h2 class="page-title">Créer votre <span>cours</span></h2>
    <div class="page-content">
    <!-- navbar du menu de l'utilisateur  -->
        <div>
            <nav class="navbar">
                <h3 class="title-navbar">Membre</h3>
                <ul>
                    <li><a href="#">Mes cours</a></li>
                    <li><a href="#">Profil</a></li>
                    <li><a href="#">Email</a></li>
                    <li><a href="#">Mot de passe</a></li>
                </ul>
                <h3 class="title-navbar">Instructeur</h3>
                <ul>
                    <li><a href="#">Mes cours</a></li>
                    <li><a href="#">Créer un cours</a></li>
                </ul>
            </nav>
        </div>

        <!-- formulaire de création d'un cours -->

        <form on:submit={handleSubmit} class="form">
            <div class="part-one">
                <!-- Titre -->
                <div>   
                    <label for="title">Titre</label>
                    <input bind:value={title} id="title" type="text" required="true"> 
                </div>
                <!-- categorie -->
                <div> 
                    <label for="cat">Catégorie</label>
                    <input bind:value={category} id="cat" type="text" required="true">
                </div>
                <!-- Difficulté -->
                <div> 
                    <label for="difficulty">Difficulté</label>
                    <input bind:value={difficulty} id="difficulty" type="text" required="true">
                </div>
            </div>
            <div class=part-two>
            <!-- Description -->
                <div>
                    <label for="desc">Description</label>
                    <textarea  id="desc" bind:value={description} required="true"></textarea>
                </div>
                <!-- Vidéo -->
                <div>
                    <!-- Ajouter le fichier manuellement -->
                    <label for="video-file">Fichier vidéo</label>
                    <input id="video-file" type="file" name="file_data"accept="video/*" on:change={handleFileChange} required="true">
                </div>
                <!-- Entrer l'URL manuellement -->
                <!-- <div>
                    <label for="video-url">URL de la vidéo</label>
                    <input id="video-url" type="url" required="true">
                </div> -->
            </div>
            <div class="button-zone">
                <button>Ajouter</button>
            </div>
        </form>
    </div>
</main>

<style>
@import "../../styles/variables.css";

    /* CSS page globale */
    .create-lesson-page{
        font-family: Helvetica, Arial, sans-serif;
        display: flex;
        flex-direction: column;
        margin-bottom: 3rem;
    }

    /* Titre de la page */
    .page-title{
        font-size: 2rem;
        text-align: center;
        span{
            background-color: var(--color-primary);
        }
    }

    /* Organisation des contenus de la page */
    .page-content{
        display: flex;
        flex-direction: row;
    }

    /* Style de la navbar */
    .navbar{
        background-color: var(--color-light);
        padding: 0  1rem;
        min-width: 7rem;
        border-radius: 1rem;
        padding: 1rem;
        .title-navbar{
            text-align: center;
            font-weight: 700;
            font-size: 1.3rem;
            margin: 0;
        }
        ul{
            padding: 0;
            margin: 0;
        }
        li{
            list-style-type: none;
            text-align: center;
            a{
                text-decoration: none;
                color: var(--color-darker );
            }
        }

    }

    /* Style formulaire */
    .form{
        display: flex;
        flex-direction: column;
        margin:  0 3rem 3rem 3rem;
        padding: 3rem;
        gap: 1rem;
        background-color: var(--color-light);
        border-radius: 1rem;
        label, input{
            display: block;
            border: 0;
            width: 100%;
        }
        input{
            padding: 0.3rem;
        }
        .part-one{
            display: flex;
            gap: 1rem;
        }
        .part-two{
            display: flex;
            flex-direction: column;
            gap: 1rem;
            
        }

        .button-zone{
            display: flex;
            flex-direction: row-reverse;
            button{
                background-color: var(--color-primary);
                border: none;
                font-weight: bold;
                border-radius: 0.5rem;
                font-size: 1rem;
                cursor: pointer;
                padding: 0.5rem 2rem;
            }
        }
    }
</style>