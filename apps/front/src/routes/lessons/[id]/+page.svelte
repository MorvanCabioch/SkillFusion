<script>
	import { onMount } from 'svelte';
	import VimeoPlayer from '$lib/components/Player-vimeo.svelte';
    import {error} from '@sveltejs/kit'
	import { page } from '$app/stores';
    let creatorName = $state('Fabrice');
	let creatorAvatar = $state('fabrice.jpg');
    let videoId = $state('');

	let checkLogo = $state('checked.png');
	let showMore = $state(false);
	let shortDescriptionSize = $state(250);
	let displayedDescription = $derived((showMore === false) ? videoDescription.slice(0, shortDescriptionSize) : videoDescription);
	let showMoreButton = $derived((showMore === false) ? "Afficher plus..." : "Afficher moins...");

// Initialisation des variables
let lesson = $state({});
let isLoading = $state(true);
let errorMessage = $state('');

// Récupération des infos du cours
onMount(
    async function getLessonInfo(){
        const id = $page.params.id;

    // Appel API pour récupérer les infos d'un cours
        try{
            const response = await fetch(`http://localhost:3000/lessons/${id}`)
        if(!response.ok){
            throw new Error(`Erreur HTTP: ${response.status} `);
        }
        const data = await response.json();

        lesson=data;
        console.log("lesson", lesson)
    }
    catch (error){
        console.log(error);
        errorMessage = 'Impossible de charger le cours';
    }
    finally{
        isLoading = false;
        // return url
    };
});

</script>

<!-- Titre et info de vidéos -->
<div class="lesson-page">
	<article class="video-section">
		<section class="video-infos">
			<div class="user-info">
				<img class="avatar-photo" src={creatorAvatar} alt="Photo de profil" />
				<div class="creator-section">
					<span>{creatorName}</span>
					<img class="check-logo" src={checkLogo} alt="badge validé" />
				</div>
			</div>
			<div class="video-title">
				<h1>{lesson?.title}</h1>
			</div>
		</section>
		<!-- Vidéo player-->
        {console.log("link",lesson?.video_link)}
		<section class="video-player">
			<VimeoPlayer id="https://vimeo.com/1177333672"/>
			<!-- 	<img class="thumbnail" src={videoThumbnail} alt="Miniature vidéo" /> -->
		</section>
	</article>
	<section class="description">
		<span>Description:</span>
		<p>{lesson?.description}</p>
		<span class="show-more" on:click={() => showMore = !showMore}>
			{showMoreButton}
		</span>
	</section>
</div>

<style>
	.lesson-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1rem 2rem 4rem;
		font-family: Helvetica, Arial, sans-serif;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.video-section {
		width: 60%;
	}

	.video-infos {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding-bottom: 1%;
		max-width: 100%;
	}
	.user-info {
		display: flex;
		align-items: center;
	}
	.creator-section {
		font-size: 20px;
		font-weight: bold;
		margin-left: 1rem;
	}
	.avatar-photo {
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		object-fit: cover;
	}
	.check-logo {
		width: 12px;
	}
	.video-title {
		font-size: 12px;
		font-weight: 300;
	}
	.video-player {
		width: 100%;
		aspect-ratio: 16 / 9;
		border-radius: 10px;
		overflow: hidden;
	}

	.thumbnail {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.description {
		margin-top: 2rem;
		background-color: rgba(237, 237, 237, 1);
		padding: 1rem;
		border-radius: 12px;
		width: 100%;
	}
	.description span {
		font-weight: bold;
	}
	.description p {
		white-space: pre-line;
	}
	.show-more {
	cursor: pointer;
}

/* Responsive */
/* mobile */
@media (max-width: 767px) {
	.video-section{
		width: 95%;
	}
	.lesson-page{

	}
	.video-infos{
		display: flex;
		flex-direction: column;
		align-items: center;
	}
}

/* tablette */
@media (min-width: 768px) and (max-width: 1023px) {
	.video-section{
		width: 90%;
	}
}

/* desktop et + */
@media (min-width: 1024px) {
}
</style>
