<script>
	import { onMount } from "svelte";
    import Card from "$lib/components/Card.svelte";

// Définition des variables
    // Variables de chargement de la page
    let isLoading = $state(true);
    let errorMessage = $state('');

    // Variable de récupération de filtres à utiliser dans le get lessons
    let connectedUser = $state();
    let lessons = $state({});

// Fonction pour récupérer les cours créé par l'utilisateur

    onMount( async () => {
        try{
            // Récupération de l'ID du user du local storage
            const user = localStorage.getItem("user")
            if (!user){
                // Si le user est undefined, alors erreur
                throw new Error("Non connecté")
            }

            // Appel vers l'api pour récupéré la liste des leçon du user connecté
            const lesonsResponse = await fetch('http://localhost:3000/users/1/myLessons', {
                method: 'GET', 
                headers: {
                    "Content-Type": "application/json",
                },
            }); 
            console.log(lesonsResponse)
            if (!lesonsResponse.ok) throw new Error("Erreur API");

            lessons = await lesonsResponse.json()
            isLoading = false;

        }catch(error){
            errorMessage = error.message;
            isLoading = false;
            
        }
    });

</script>

<!-- html -->

    <div class="lesson-page">
        <section class="lessons">
            {#if isLoading}
                <p class="status-message">Chargement des cours...</p>
            {:else if errorMessage}
                <p class="error-message">{errorMessage}</p>
            {:else if lessons.length === 0}
                <p class="status-message">Aucun cours disponible.</p>
            {:else}
                {#each lessons as lesson (lesson.id)}
                    <Card {lesson} />
                {/each}
            {/if}
        </section>
    </div>

<style>
    .lesson-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1.5rem 2rem 3rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
		box-sizing: border-box;
		overflow-x: hidden;
	}

	.lessons {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		align-items: start;
		min-width: 0;
	}

</style>