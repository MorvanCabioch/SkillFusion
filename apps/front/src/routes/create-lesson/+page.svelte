<script>
	import { onMount } from "svelte";

// initialisation de variables sans valeur

    // Variables du select
    let selected = $state();
    let categories = $state([]);
    // Variable pour la création du cours
    let id ;
    let title = $state();
    let description = $state();
    let category = $state();
    let difficulty = $state();
    let videoFile = $state();
    let creator_id = $state();
    let vimeoToken = import.meta.env.VITE_VIMEO_TOKEN;

    onMount(async ()=>{
        // Récupération des catégories pour le select catégorie
        const response = await fetch('http://localhost:3000/categories');
        const data = await response.json();;   
        categories = data;   

        // Récupération de l'utilisateur connecté depuis le localStorage pour le définir comme createur de la vidéo
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            creator_id = user.id;
            
        }
    });

    // Récupération du fichier vidéo du formulaire pour l'envoyer a vimeo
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
                'Authorization': `Bearer ${vimeoToken}`
                ,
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
            creator_id: creator_id  // Id de l'utilisateur connecté
        };

        const jwt = localStorage.getItem("token");

        if (!jwt){
            throw new Error ('Vous devez être connecté');
        }

        // Envoyer l'objet lesson à noter api
        const lessonResponse = await fetch('http://localhost:3000/lessons', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${jwt}`
            },
            body: JSON.stringify(lessonData),
        });
        console.log(lessonResponse)

        // Gestion en cas d'erreur API interne

        if (lessonResponse.ok) {
            const newLesson = await lessonResponse.json();
            if (lessonResponse)
            window.location.href=`http://localhost:5173/users/me/my-lessons/`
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


<div class="create-lesson-page">
    <h2 class="page-title">Créer votre <span>cours</span></h2>
    <div class="page-content">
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
                </div>
                <div class="button-zone">
                    <button>Ajouter</button>
                </div>
            </form>
        </div>
    </div>
</div>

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
            padding: 0.2rem 0.5rem;
            border-radius: 1rem;
        }
    }

    button{
                    background-color: var(--color-primary);
                    border: none;
                    font-weight: bold;
                    border-radius: 0.5rem;
                    font-size: 1rem;
                    cursor: pointer;
                    padding: 0.5rem 2rem;
                }
    @media (max-width: 801px){

        .form-container{
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            margin: auto;
            background-color: var(--color-light);
            border-radius: 1rem;
            
            .form{
                margin: 1.2rem;
                
            }
        input{
            padding: 0.3rem;
        }
        }

        .part-one, div{
                display: flex;
                flex-direction: column;
                gap: 1rem;
        }
        .part-two{
            padding: 1rem 0 2rem;
        }
    }


    /* CSS pour laptop et tablette */
    @media (min-width: 801px){

        /* Organisation des contenus de la page */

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
            }
        }
    }
</style>