<script>
	import { onMount } from 'svelte';
	let creatorName = $state('Fabrice');
	let creatorAvatar = $state('fabrice.jpg');
	let videoTitle = $state('REALISER UN BUREAU EN BOIS');
	let videoThumbnail = $state('builddesk.jpg');
	let videoDescription = $state(
		"Merci d'avoir regardé la vidéo hesite pas a laisser un commentaire si besoin d'aide, Récapitulatif des Matériaux, Bois Vis scie a bois perceuse"
	);
	let checkLogo = $state('checked.png');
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
		<img class="thumbnail" src={videoThumbnail} alt="Miniature vidéo" />
	</section>
</article>
	<section class="description">
		<span>DESCRIPTION:</span>
		<p>{videoDescription}</p>
	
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
	max-width: 60%;
}

	.video-infos {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding-bottom: 1%;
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
	max-width: 100%;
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
}
.description span{
	font-weight: bold;
	text-transform: uppercase;
}
</style>
