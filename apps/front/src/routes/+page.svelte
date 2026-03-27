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

	@media (max-width: 1100px) {
		.hero h1 {
			font-size: 3.2rem;
		}

		.bricolage h2,
		.debutant h2,
		.explore h2,
		.forum h2 {
			font-size: 1.6rem;
		}

		.course {
			font-size: 2rem;
		}
	}
</style>
