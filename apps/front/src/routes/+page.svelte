<script>
	import { onMount } from 'svelte';
	import logo from '$lib/assets/logo.svg';

	// contient les catégories récupérées via L'API
	let categories = $state([]);

	// contient les cours récupérés via l'API
	let lessons = $state([]);

	// contiendra un seul cours aléatoire
	let randomLesson = $state(null);

	//chargement des données
	let isLoading = $state(true);

	//message erreur si fetch echoué
	let errorMessage = $state('');

	//Fetch
	onMount(async () => {
		try {
			//initialisation
			isLoading = true;
			errorMessage = '';

			// on récupère catégories + cours en parallèle
			const [categoriesResponse, lessonsResponse] = await Promise.all([
				fetch('http://localhost:3000/categories'),
				fetch('http://localhost:3000/lessons')
			]);

			//si pas Ok => erreur
			if (!categoriesResponse.ok) {
				throw new Error(`Erreur HTTP catégories : ${categoriesResponse.status}`);
			}
			if (!lessonsResponse.ok) {
				throw new Error(`Erreur HTTP cours: ${lessonsResponse.status}`);
			}
			//transformation de la réponse en json
			const categoriesData = await categoriesResponse.json();
			const lessonsData = await lessonsResponse.json();
			//stockage données dans state
			categories = categoriesData;
			lessons = lessonsData;

			// on choisit un seul cours aléatoire si on a des données
			if (lessons.length > 0) {
				const randomIndex = Math.floor(Math.random() * lessons.length);
				randomLesson = lessons[randomIndex];
			}
		} catch (error) {
			//affichage dans la console
			console.error('Erreur lors du Fetch des catégories:', error);
			//affichage message d'erreur à l'utilisateur
			errorMessage = 'Impossible de charger les données.';
		} finally {
			isLoading = false;
		}
	});
</script>

<section class="home-page">
	<header class="hero">
		<h1>LANCEZ VOUS DANS LE <span>BRICOLAGE</span></h1>
		<p>Des formations DIY en ligne pour apprendre, pratiquer et progresser à votre rythme.</p>
	</header>

	<!-- Grille en Bento pour les sections principales -->
	<section class="bento-grid">
		<div class="card logo">
			<img src={logo} alt="Logo SkillFusion" />
		</div>

		<div class="card debutant">
			<h2>Débutant</h2>
		</div>

		<div class="card bricolage">
			<h2>Bricolage</h2>
		</div>

		<!-- CTA principal -->
		<a href="/lessons" class="card explore">
			<h2>EXPLOREZ LES COURS</h2>
		</a>

		<a href={randomLesson ? `/lessons/${randomLesson.id}` : '/lessons'} class="card course">
			<p>Voir le cours</p>

			{#if randomLesson}
				<h3>{randomLesson.title}</h3>
			{:else if isLoading}
				<h3>Chargement...</h3>
			{:else}
				<h3>Aucun cours disponible</h3>
			{/if}
		</a>
		
	</section>

	<!-- Liste des catégories -->
	<section class="categories">
		<!-- cas 1 : chargement -->
		{#if isLoading}
			<p class="status-message">Chargement des catégories...</p>

			<!-- cas 2 : erreur -->
		{:else if errorMessage}
			<p class="error-message">{errorMessage}</p>

			<!-- cas 3 : aucune donnée -->
		{:else if categories.length === 0}
			<p class="status-message">Aucune catégorie disponible.</p>

			<!-- cas 4 : données OK -->
		{:else}
			<ul>
				{#each categories as category (category.id)}
					<li>
						<!-- on affiche le nom de la catégorie -->
						<a href="/lessons">{category.name}</a>
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</section>

<style>
	/* =========================
	PAGE
========================= */

	.home-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1rem 2rem 4rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
	}

	/* =========================
	HERO
========================= */

	.hero {
		margin-bottom: 2.5rem;
		text-align: center;
	}

	.hero h1 {
		margin: 0 0 1rem;
		color: #000000;
		font-size: 4rem;
		font-weight: 700;
		line-height: 1.05;
		text-transform: uppercase;
	}

	.hero span {
		display: inline-block;
		padding: 0.1rem 0.35rem;
		border-radius: 0.4rem;
		background-color: #ffb724;
	}

	.hero p {
		margin: 0;
		color: #000000;
		font-size: 1.3rem;
		font-weight: 400;
	}

	/* =========================
	BENTO GRID
========================= */

	.bento-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-auto-rows: 180px;
		gap: 1.25rem;
		margin-bottom: 1.25rem;
	}

	.card {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		box-sizing: border-box;
		overflow: hidden;
		border-radius: 1.75rem;
		text-decoration: none;
	}

	.card p,
	.card h2,
	.card h3 {
		margin: 0;
	}

	/* =========================
	CARTES
========================= */

	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #efefef;
	}

	.logo img {
		display: block;
		width: 300px;
		height: auto;
	}

	.course {
		grid-column: span 2;
		flex-direction: column;
		gap: 0.5rem;
		background-color: #000000;
		color: #fbf8fa;
		text-align: center;
	}

	.course p {
		font-size: 2.4rem;
		font-weight: 700;
	}

	.course h3 {
		font-size: 1.1rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.bricolage {
		background-color: #000000;
		color: #fbf8fa;
	}


	.debutant {
		background-color: #ffb724;
		color: #000000;
	}

	.explore {
		grid-column: span 2;
		background-color: #ffb724;
		color: #000000;
	}

	.bricolage h2,
	.debutant h2,
	.explore h2 {
		font-size: 2rem;
		font-weight: 700;
		text-align: center;
	}

	/* =========================
	CATEGORIES
========================= */

	.categories ul {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.categories a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 88px;
		padding: 1rem;
		border-radius: 1.1rem;
		background-color: #000000;
		color: #fbf8fa;
		font-size: 1.1rem;
		font-weight: 700;
		text-decoration: none;
		text-align: center;
	}

	/* =========================
	HOVER
========================= */

	.course:hover,
	.explore:hover,
	.categories a:hover {
		transform: translateY(-2px);
		transition: transform 0.2s ease;
	}

	/* =========================
	TABLETTE / PETIT LAPTOP
========================= */

	@media (max-width: 1100px) {
		.home-page {
			padding: 1rem 1.5rem 3rem;
		}

		.hero h1 {
			font-size: 3.2rem;
		}

		.hero p {
			font-size: 1.15rem;
		}

		.bento-grid {
			grid-template-columns: repeat(2, 1fr);
			grid-auto-rows: 165px;
		}

		.course,
		.explore {
			grid-column: span 2;
		}
		.course p {
			font-size: 2rem;
		}

		.course h3 {
			font-size: 1rem;
		}

		.logo img {
			width: 240px;
		}

		.course {
			font-size: 2rem;
		}

		.bricolage h2,
		.debutant h2,
		.explore h2 {
			font-size: 1.6rem;
		}

		.categories ul {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	/* =========================
	TABLETTE
========================= */

	@media (max-width: 800px) {
		.home-page {
			padding: 1rem 1rem 2.5rem;
		}

		.hero {
			margin-bottom: 2rem;
		}

		.hero h1 {
			font-size: 2.6rem;
			line-height: 1.08;
		}

		.hero p {
			max-width: 32ch;
			margin: 0 auto;
			font-size: 1rem;
		}

		.bento-grid {
			grid-template-columns: repeat(2, 1fr);
			grid-auto-rows: auto;
			gap: 1rem;
		}

		.card {
			min-height: 140px;
			padding: 1.2rem;
			border-radius: 1.35rem;
		}

		.logo img {
			width: 180px;
		}

		.course {
			min-height: 100px;
			font-size: 1.8rem;
		}
		.course p {
			font-size: 1.8rem;
		}

		.course h3 {
			font-size: 0.95rem;
		}

		.bricolage h2,
		.debutant h2,
		.explore h2 {
			font-size: 1.35rem;
		}

		.categories ul {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* =========================
	MOBILE
========================= */

	@media (max-width: 600px) {
		.home-page {
			max-width: 100%;
			padding: 0 0 2rem;
		}

		.hero {
			margin-bottom: 1.5rem;
			padding: 0 1rem;
			text-align: center;
		}

		.hero h1 {
			margin-bottom: 0.85rem;
			padding-top: 0.6rem;
			font-size: 1.9rem;
			line-height: 1.05;
			letter-spacing: -1px;
		}

		.hero span {
			font-weight: 900;
		}

		.hero p {
			max-width: 50ch;
			margin: 0 auto;
			font-size: 0.9rem;
			line-height: 1.35;
		}

		.bento-grid {
			display: grid;
			grid-template-columns: 1fr 1fr;
			grid-template-areas:
				'course course'
				'logo logo'
				'bricolage debutant'
				'explore explore';
			gap: 1rem;
			margin-bottom: 1.5rem;
			padding: 0 1rem;
		}

		.card {
			min-height: unset;
			padding: 1rem;
			border-radius: 1.4rem;
		}

		.course {
			grid-area: course;
			min-height: 110px;
			flex-direction: column;
			gap: 0.35rem;
			border-radius: 1.25rem;
			background-color: #ffb724;
			color: #000000;
			text-align: center;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
		}

		.course p {
			margin: 0;
			font-size: 1.4rem;
			font-weight: 800;
		}

		.course h3 {
			font-size: 0.9rem;
			font-weight: 700;
			line-height: 1.25;
		}

		.logo {
			grid-area: logo;
			min-height: 145px;
			background: #ededed;
		}

		.logo img {
			width: 110px;
		}

		.bricolage,
		.debutant {
			min-height: 110px;
			text-align: center;
		}

		.bricolage {
			grid-area: bricolage;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		}

		.debutant {
			grid-area: debutant;
		}

		.bricolage h2,
		.debutant h2 {
			margin: 0;
			font-size: 1.15rem;
			font-weight: 800;
		}

		.explore {
			grid-area: explore;
			min-height: 48px;
			padding: 0.75rem 1rem;
			border-radius: 999px;
			background-color: #e5e5e5;
			text-align: center;
		}

		.explore h2 {
			margin: 0;
			font-size: 1.05rem;
			font-weight: 900;
			letter-spacing: 0.5px;
			text-transform: uppercase;
		}

		.categories {
			margin-top: 0.5rem;
			padding: 0 1rem;
		}

		.categories ul {
			grid-template-columns: 1fr;
			gap: 1rem;
		}

		.categories li {
			list-style: none;
		}

		.categories a {
			min-height: 72px;
			padding: 0 1rem;
			border-radius: 1.4rem;
			font-size: 1.05rem;
			font-weight: 800;
			box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
		}
	}
</style>
