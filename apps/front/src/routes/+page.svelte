<script>
	import { onMount } from 'svelte';
	import logo from '$lib/assets/logo.svg';

	// contient les catégories récupérées via L'API
	let categories = $state([]);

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

			//Appel API
			const response = await fetch('http://localhost:3000/categories');

			//si pas Ok => erreur
			if (!response.ok) {
				throw new Error(`Erreur HTTP: ${response.status}`);
			}
			//transformation de la réponse en json
			const data = await response.json();
			//stockage données dans state
			categories = data;
		} catch (error) {
			//affichage dans la console
			console.error('Erreur lors du Fetch des catégories:', error);
			//affichage message d'erreur à l'utilisateur
			errorMessage = 'Impossible de charger les catégories.';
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
		<div class="card course">
			<p>Voir le cours</p>
		</div>
		<div class="card bricolage">
			<h2>Bricolage</h2>
		</div>
		<div class="card image">
			<p>Image</p>
		</div>
		<div class="card debutant">
			<h2>Débutant</h2>
		</div>

		<!-- CTA principal -->
		<a href="/lessons" class="card explore">
			<h2>EXPLOREZ LES COURS</h2>
		</a>

		<!-- lien vers forum -->
		<a href="/forum" class="card forum">
			<h2>Forum</h2>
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
	/* CSS pour la mise en page et le style de la page d'accueil */
	.home-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1rem 2rem 4rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
	}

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
	/*grille en Bento*/
	.bento-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-auto-rows: 180px;
		gap: 1.25rem;
		margin-bottom: 1.25rem;
	}

	/* Style pour les cartes de la grille */
	.card {
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 1.75rem;
		text-decoration: none;
		padding: 1.5rem;
		box-sizing: border-box;
		overflow: hidden;
	}

	.card p,
	.card h2 {
		margin: 0;
	}

	.logo {
		background-color: #efefef;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.logo img {
		width: 300px;
		height: auto;
		display: block;
	}

	/*blocs larges*/
	.course {
		grid-column: span 2;
		background-color: #000000;
		color: #fbf8fa;
		font-size: 2.4rem;
		font-weight: 700;
	}

	.bricolage {
		background-color: #000000;
		color: #fbf8fa;
	}

	.bricolage h2,
	.debutant h2,
	.explore h2,
	.forum h2 {
		font-size: 2rem;
		font-weight: 700;
		text-align: center;
	}

	.image {
		background-color: #d9d9d9;
		color: #000000;
		font-size: 1.2rem;
		font-weight: 700;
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

	.forum {
		background-color: #fbf8fa;
		color: #000000;
	}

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

	.course:hover,
	.explore:hover,
	.forum:hover,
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

		.logo img {
			width: 240px;
		}

		.course {
			font-size: 2rem;
		}

		.bricolage h2,
		.debutant h2,
		.explore h2,
		.forum h2 {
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
			font-size: 1rem;
			max-width: 32ch;
			margin: 0 auto;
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
			font-size: 1.8rem;
			min-height: 100px;
		}

		.bricolage h2,
		.debutant h2,
		.explore h2,
		.forum h2 {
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
		padding: 0 0 2rem;
		max-width: 100%;
	}

	.hero {
		text-align: center;
		margin-bottom: 1.5rem;
		padding: 0 1rem;
	}

	.hero h1 {
		font-size: 1.9rem;
		line-height: 1.05;
		margin-bottom: 0.85rem;
		letter-spacing: -1px;
        padding-top: 0.6rem;
	}

	.hero span {
		font-weight: 900;
	}

	.hero p {
		font-size: 0.9rem;
		line-height: 1.35;
		max-width: 50ch;
		margin: 0 auto;
	}

	.bento-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-areas:
			"course course"
			"logo image"
			"bricolage debutant"
			"explore explore";
		gap: 1rem;
		padding: 0 1rem;
		margin-bottom: 1.5rem;
	}

	.card {
		padding: 1rem;
		border-radius: 1.4rem;
		min-height: unset;
	}

	.course {
		grid-area: course;
		min-height: 84px;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		border-radius: 1.25rem;
		background-color: #ffb724;
		color: #000000;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
	}

	.course p,
	.course h2 {
		font-size: 1.4rem;
		font-weight: 800;
		margin: 0;
	}

	.logo {
		grid-area: logo;
		min-height: 145px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #ededed;
	}

	.logo img {
		width: 110px;
		height: auto;
	}

	.image {
		grid-area: image;
		min-height: 145px;
		overflow: hidden;
		padding: 0;
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		border-radius: 1.4rem;
	}

	.bricolage {
		grid-area: bricolage;
		min-height: 110px;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	}

	.debutant {
		grid-area: debutant;
		min-height: 110px;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.bricolage h2,
	.debutant h2 {
		font-size: 1.15rem;
		font-weight: 800;
		margin: 0;
	}

	.explore {
		grid-area: explore;
		min-height: 48px;
		padding: 0.75rem 1rem;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		background-color: #e5e5e5;
		border-radius: 999px;
	}

	.explore h2 {
		font-size: 1.05rem;
		font-weight: 900;
		margin: 0;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.forum {
		display: none;
	}

	.categories {
		padding: 0 1rem;
		margin-top: 0.5rem;
	}

	.categories ul {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	.categories li {
		list-style: none;
	}

	.categories a {
		min-height: 72px;
		border-radius: 1.4rem;
		font-size: 1.05rem;
		font-weight: 800;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 0 1rem;
		box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
	}
}
</style>
