<svelte:head>
    <script src="https://player.vimeo.com/api/player.js"></script>
</svelte:head>

>>>>>>> main
<script>
    import { onMount } from "svelte";
    import Filter from "$lib/components/Filter.svelte";
    import Card from "$lib/components/Card.svelte";
    import VimeoPlayer from '../../lib/components/Player-vimeo.svelte';
    
    //contient les cours récupérés via API
    let lessons = $state([]);

    //état de chargement
    let isLoading = $state(true);
    //erreur
    let errorMessage = $state('');
    	//Fetch
	onMount(async () => {
		try {
			//initialisation
			isLoading = true;
			errorMessage = '';

			//Appel API
			const response = await fetch('http://localhost:3000/lessons');

			//si pas Ok => erreur
			if (!response.ok) {
				throw new Error(`Erreur HTTP: ${response.status}`);
			}
			//transformation de la réponse en json
			const data = await response.json();
			//stockage données dans state
            
			lessons = data;
		} catch (error) {
			//affichage dans la console
			console.error('Erreur lors du Fetch des lessons:', error);
			//affichage message d'erreur à l'utilisateur
			errorMessage = 'Impossible de charger les cours.';
		} finally {
			isLoading = false;
		}
	});

</script>

<!-- html -->
<<<<<<< HEAD
<!-- Header -->

<h2>Explorez nos Cours</h2>
<p>Des formations DIY pour tous niveaux et accessible à tout moment.</p>

<section>
    <Filter />
</section>


<section>
    <Card />
</section>


<!-- Footer -->

<style>


=======


<div class="lesson-page">
    <div class="page-header">
        <h2 class="page-title">Explorez nos <strong>Cours</strong></h2>
        <p class="page-description">Des formations DIY pour tous niveaux et accessible à tout moment.</p>
    </div>
    <div class="main">
        <section class="filter">
            <Filter />
        </section>


        <section class="lessons">
			{#if isLoading}
				<p class="status-message">Chargement des cours...</p>

			{:else if errorMessage}
				<p class="error-message">{errorMessage}</p>

			{:else if lessons.length === 0}
				<p class="status-message">Aucun cours disponible pour le moment.</p>

			{:else}
				{#each lessons as lesson (lesson.id)}
					<Card lesson={lesson} />
				{/each}
			{/if}
        </section>
        <div class="vimeo-player">
                <VimeoPlayer id={1176916731} />
        </div>
    </div>
</div>


<style>

        .lesson-page{
            font-family: Helvetica, Arial, sans-serif;
            display: flex;
            flex-direction: column;
            margin-bottom: 3rem;
        }

        .page-header{
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0 0 2rem 10rem;
            .page-title{
                text-transform: uppercase;
                margin:0;
                strong{
                    background-color: var(--color-primary);
                }
            }
        }

        .main{
            display: flex;
            flex-direction: row;
            gap: 1rem;
        }

        .lessons{
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 1rem;
            margin-left: 15rem;
        }

        .filter{
            position: fixed;
            top: 10rem;
        }
>>>>>>> main

        .vimeo-player{
            height: auto;
            width: 50dvw;
        }
</style>