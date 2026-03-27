<script>
// const createList = async (list) => api("/lists", "POST", list);

// const addList = async (e) => {
//     e.preventDefault();
//     const formData = new FormData(e.target);
//     const text = formData.get("text");

//     try {
//       const list = await createList({
//         title: text,
//         position: lists.length + 1,
//       });

//       lists.push({ ...list, cards: [] });

//       e.target.reset();

//       const modal = document.getElementById(`add-list`);
//       modal.close(); // Close the modal after adding the list
//     } catch (e) {
//       form.error = "Une erreur s'est produite lors de la création de la liste.";
//     }
//   };

//  <form onsubmit={addList}>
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

        <form method="POST" class="form">
            <div class="part-one">
                <!-- Titre -->
                <div>   
                    <label for="title">Titre</label>
                    <input id="title" type="text" required="true"> 
                </div>
                <!-- categorie -->
                <div> 
                    <label for="cat">Catégorie</label>
                    <input id="cat" type="select" required="true">
                </div>
                <!-- Difficulté -->
                <div> 
                    <label for="difficulty">Difficulté</label>
                    <input id="difficulty" type="select" required="true">
                </div>
            </div>
            <div class=part-two>
            <!-- Description -->
                <div>
                    <label for="desc">Description</label>
                    <input id="desc" type="textarea" required="true">
                </div>
                <!-- Vidéo -->
                <div>
                    <!-- Ajouter le fichier manuellement -->
                    <label for="video-file">Fichier vidéo</label>
                    <input id="video-file" type="file" required="true">
                </div>
                <!-- Entrer l'URL manuellement -->
                <div>
                    <label for="video-url">URL de la vidéo</label>
                    <input id="video-url" type="url" required="true">
                </div>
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