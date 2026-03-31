<script>
	import { onMount } from "svelte";

// Récupération des informations pour le select catégorie
    // initialisation sans valeur
    let selected = $state();
    let categories = $state([]);

    onMount(async ()=>{
        const response = await fetch('http://localhost:3000/categories');
        const data = await response.json();;   
        categories = data;   
        return categories
    });







//######################################
// Fonction formulaire > Envoie du fichier vidéo à Vimeo
// Fonctions pour créer le cours avec notre API interne
//######################################

// Initialisation des variables pour remplir le formulaire de creation de cours
    let id ;
    let title = $state();
    let description = $state();
    let category = $state();
    let difficulty = $state();
    let videoFile = $state();
    let creator_id = $state();
    let vimeoToken = import.meta.env.VITE_VIMEO_TOKEN;

    // Récupération du fichier vidéo du formulaire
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

            let lessonData = {
            title: title,
            description: description,
            difficulty: difficulty,
            }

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
                "name": `${lessonData.title}`,
                "description": `${lessonData.description}`,
                "privacy": { "view": "anybody" }
            }),
        });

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
        if (!uploadResponse.ok) {
            throw new Error(`Erreur lors de l'upload Vimeo : ${uploadResponse.statusText}`);
        }

        // Récupération de l'URL de la vidéo complète
        const videoLink = createData.link;  


        // Construction de l'objet à envoyé à notre api Back
        lessonData = {
            title: title,
            description: description,
            difficulty: difficulty,
            category_id: selected.id,
            video_link: videoLink,
            creator_id: 1  // Id de test, il faudra extraire l'id du user connecté une fois la page connexion mise en place
        };

        // Envoyer l'objet lesson à noter api
        const lessonResponse = await fetch('http://localhost:3000/lessons', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(lessonData),
        });
        console.log(lessonResponse)

        // Gestion en cas d'erreur API interne

        if (lessonResponse.ok) {
            const newLesson = await lessonResponse.json();
            console.log('Leçon créée avec succès :', newLesson);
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
        <div class="form-container">
            <form onsubmit={handleSubmit} class="form">
                <div class="part-one">
                    <!-- Titre -->
                    <div>   
                        <label for="title">Titre</label>
                        <input bind:value={title} id="title" type="text" required="true"> 
                    </div>
                    <!-- categorie -->
                    <div> 
                        <label for="cat">Catégorie</label>
                        <select bind:value={selected} id="cat" required="true">
                        {#each categories as  category}
                        <option value={category}>{category.name}</option>
                        {/each}
                        </select>
                        {console.log("selected", selected)}
                    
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
                        <input id="video-file" type="file" name="file_data"accept="video/*" onchange={handleFileChange} required="true">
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
        font-size: 1.3rem;
    }

    /* Titre de la page */
    .page-title{
        font-size: 2rem;
        text-align: center;
        span{
            background-color: var(--color-primary);
        }
    }
    @media (max-width: 801px){
        .navbar{
            visibility: hidden;
        }
    }


    /* CSS pour laptop et tablette */
    @media (min-width: 801px){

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

        .form-container{
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            margin: auto;
        }

        /* Style formulaire */
        .form{
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            margin: auto;
            padding: 3rem;
            gap: 1rem;
            background-color: var(--color-light);
            border-radius: 1rem;
            max-width: 600px; 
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

            #desc{
                width: 100%;
                height: 2rem;
                max-height: 5rem;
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
    }
</style>