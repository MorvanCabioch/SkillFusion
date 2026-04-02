<script>
    import { onMount } from "svelte";
    import Card from "$lib/components/Card.svelte";
    import { parseJwt } from '$lib/jwt.js';

// Définition des variables
    // Variables de chargement de la page
    let isLoading = $state(true);
    let errorMessage = $state('');

    // Variable de récupération de filtres à utiliser dans le get lessons
    let connectedUser = $state();
    let lessons = $state({});

// Fonction pour récupérer les cours créé par l'utilisateur

    onMount( async () => {
        try {
            // Récupération du JWT
            const jwt = localStorage.getItem("token");
            if (!jwt) {
                throw new Error("Non connecté");
            }
            // Décodage du JWT pour obtenir le userId
            const payload = parseJwt(jwt);
            if (!payload || !payload.id) {
                throw new Error("Token invalide");
            }
            const userId = payload.id;

            // Appel vers l'api pour récupérer la liste des leçons du user connecté
            const lesonsResponse = await fetch(`http://localhost:3000/users/${userId}/myLessons`, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${jwt}`
                },
            });
            if (!lesonsResponse.ok) throw new Error("Une erreur est survenue, essayez de vous déconnecter et de vous reconnecter");

            lessons = await lesonsResponse.json();
            isLoading = false;

        } catch(error) {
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