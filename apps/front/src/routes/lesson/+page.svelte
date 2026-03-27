<script>
	import { onMount } from 'svelte';
	import VimeoPlayer from '../../lib/components/Player-vimeo.svelte';
	let creatorName = $state('Fabrice');
	let creatorAvatar = $state('fabrice.jpg');
	let videoTitle = $state('REALISER UN BUREAU EN BOIS');
	let videoThumbnail = $state('builddesk.jpg');
	let videoDescription = $state(`
Dans cette vidéo, nous allons fabriquer un bureau en bois simple, solide et esthétique, idéal pour un espace de travail à la maison.

Nous commencerons par la présentation du matériel nécessaire : planches de bois, vis à bois, équerres, colle à bois, perceuse-visseuse, scie, ponceuse, papier abrasif, mètre et serre-joints.

La première étape consiste à prendre les mesures exactes du bureau en fonction de l’espace disponible. Une fois les dimensions validées, nous passons à la découpe des différentes pièces.

Après la découpe, toutes les surfaces sont soigneusement poncées afin d’éliminer les échardes et d’obtenir un toucher lisse.

L’assemblage du bureau se fait progressivement. Nous fixons d’abord les éléments de structure pour créer une base stable, puis nous renforçons l’ensemble avec des traverses ou des équerres si nécessaire.

Matériaux et outils utilisés :
- Plateau en bois
- Tasseaux ou pieds en bois
- Vis à bois
- Colle à bois
- Perceuse-visseuse
- Scie
- Ponceuse
- Papier abrasif
- Mètre
- Niveau`);
	let checkLogo = $state('checked.png');
	let showMore = $state(false);
	let shortDescriptionSize = $state(250);
	let displayedDescription = $derived((showMore === false) ? videoDescription.slice(0, shortDescriptionSize) : videoDescription);
	let showMoreButton = $derived((showMore === false) ? "Afficher plus..." : "Afficher moins...");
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
				<h1>{videoTitle}</h1>
			</div>
		</section>
		<!-- Vidéo player-->
		<section class="video-player">
			<VimeoPlayer id={1177327221} />
			<!-- 	<img class="thumbnail" src={videoThumbnail} alt="Miniature vidéo" /> -->
		</section>
	</article>
	<section class="description">
		<span>Description:</span>
		<p>{displayedDescription}</p>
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
