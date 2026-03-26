<script>

</script>

<!-- html -->


<main class="create-lesson-page">
    <h2 class="page-title">Créer votre <span>cours</span></h2>
    <div class="page-content">
    <!-- navbar du menu de l'utilisateur  -->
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

        <!-- formulaire de création d'un cours -->

        <section class="form">
            <div>
                <!-- Titre -->
                <label for="title">Titre</label>
                <input id="title" type="text" required="true"> 
                <!-- categorie -->
                <label for="cat">Catégorie</label>
                <input id="cat" type="select" required="true">
                <!-- Difficulté -->
                <label for="difficulty">Difficulté</label>
                <input id="difficulty" type="select" required="true">
            </div>

            <!-- Description -->
            <label for="desc">Description</label>
            <input id="desc" type="textarea" required="true">
            <!-- Vidéo -->
            <label for="video-file">Fichier vidéo</label>
            <!-- Ajouter le fichier manuellement -->
            <input id="video-file" type="file" required="true">
            <!-- Entrer l'URL manuellement -->
            <label for="video-url">URL de la vidéo</label>
            <input id="video-url" type="url" required="true">

            <button>Ajouter</button>
        </section>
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
        .title-navbar{
            text-align: center;
            font-weight: 700;
            font-size: 1.3rem;
        }
        ul{
            padding: 0;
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


</style>