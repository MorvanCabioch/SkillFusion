<script>
	import { onMount } from 'svelte';
	import Filter from '$lib/components/Filter.svelte';
	import Card from '$lib/components/Card.svelte';

	// =========================
	// DONNÉES PRINCIPALES
	// =========================

	// Contient tous les cours récupérés depuis l'API
	let lessons = $state([]);

	// Permet d'afficher un message de chargement
	let isLoading = $state(true);

	// Permet d'afficher un message d'erreur
	let errorMessage = $state('');

	// =========================
	// FETCH DES COURS
	// =========================

	onMount(async () => {
		try {
			isLoading = true;
			errorMessage = '';

			// Appel à l'API backend
			const response = await fetch('http://localhost:3000/lessons');

			// Si la réponse n'est pas OK → erreur
			if (!response.ok) {
				throw new Error(`Erreur HTTP: ${response.status}`);
			}

			// Transformation en JSON
			const data = await response.json();

			// Stockage dans le state
			lessons = data;
		} catch (error) {
			console.error('Erreur lors du Fetch des lessons:', error);
			errorMessage = 'Impossible de charger les cours.';
		} finally {
			isLoading = false;
		}
	});
</script>

<div class="lesson-page">
	<!-- =========================
	     HEADER
	========================= -->
	<header class="page-header">
		<h1 class="page-title">
			Explorez nos <strong>cours</strong>
		</h1>

		<p class="page-description">
			Des formations DIY pour tous niveaux et accessible à tout moment.
		</p>
	</header>

	<!-- =========================
	     FILTRES RAPIDES EN HAUT
	========================= -->
	<section class="top-pills">
		<button class="pill active" type="button">Tous</button>
		<button class="pill" type="button">Bricolage</button>
		<button class="pill" type="button">Électricité</button>
		<button class="pill" type="button">Plomberie</button>
		<button class="pill" type="button">Jardinage</button>

		<!-- Le select est poussé à droite -->
		<select class="sort-select">
			<option>Trier par : Popularité</option>
		</select>
	</section>

	<!-- =========================
	     LAYOUT PRINCIPAL
	     colonne gauche = filtre
	     colonne droite = cards
	========================= -->
	<div class="content-layout">
		<aside class="sidebar">
			<Filter />
		</aside>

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
</div>

<style>
	/* =========================
	   PAGE GLOBALE
	========================= */

	.lesson-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1.5rem 2rem 3rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
	}

	/* =========================
	   HEADER
	========================= */

	.page-header {
		margin-bottom: 1.5rem;
		text-align: center;
	}

	.page-title {
		margin: 0;
		color: #000000;
		font-size: 3.4rem;
		font-weight: 800;
		line-height: 1.05;
		text-transform: uppercase;
	}

	.page-title strong {
		padding: 0.05rem 0.3rem;
		background-color: #ffb724;
	}

	.page-description {
		max-width: 34ch;
		margin: 0.5rem auto 0;
		color: #000000;
		font-size: 1.1rem;
		line-height: 1.3;
		text-align: center;
	}

	/* =========================
	   FILTRES RAPIDES
	========================= */

	.top-pills {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-bottom: 1.5rem;
	}

	.pill {
		padding: 0.75rem 1.2rem;
		border: none;
		border-radius: 0.45rem;
		background-color: #e4e4e4;
		color: #000000;
		font-size: 0.95rem;
		font-weight: 500;
		cursor: pointer;
	}

	.pill.active {
		background-color: #ffb724;
		font-weight: 700;
	}

	.sort-select {
		margin-left: auto;
		padding: 0.75rem 1rem;
		border: none;
		border-radius: 0.45rem;
		background-color: #e4e4e4;
		color: #000000;
		font-size: 0.95rem;
		font-weight: 500;
	}

	/* =========================
	   LAYOUT
	========================= */

	.content-layout {
		display: grid;
		grid-template-columns: 240px 1fr;
		gap: 1.5rem;
		align-items: start;
	}

	.sidebar {
		width: 100%;
	}

	/* =========================
	   GRID DES CARDS
	========================= */

	.lessons {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		align-items: start;
	}

	/* =========================
	   ETATS
	========================= */

	.status-message,
	.error-message {
		grid-column: 1 / -1;
		margin: 0;
		padding: 1rem;
		text-align: center;
		background-color: #efefef;
		border-radius: 0.75rem;
		font-weight: 600;
	}

	.error-message {
		background-color: #ffe7e7;
	}

	/* =========================
	   RESPONSIVE
	========================= */

	@media (max-width: 900px) {
		.lesson-page {
			padding: 1rem;
		}

		.content-layout {
			grid-template-columns: 1fr;
		}

		.lessons {
			grid-template-columns: 1fr;
		}

		.sort-select {
			margin-left: 0;
		}
	}
</style>