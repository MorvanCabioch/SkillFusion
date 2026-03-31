<script>
	import { onMount } from 'svelte';
	import Filter from '$lib/components/Filter.svelte';
	import Card from '$lib/components/Card.svelte';

	// =========================
	// DONNÉES PRINCIPALES
	// =========================

	// Contient tous les cours récupérés depuis l'API
	let lessons = $state([]);

	// Contient toutes les catégories récupérées depuis l'API
	let categories = $state([]);

	//Catégorie sélectionnée dan le filtre
	let selectedCategory = $state(null);

	// Niveau sélectionné dans le filtre

	let selectedLevel = $state('');

	// Permet d'afficher un message de chargement
	let isLoading = $state(true);

	// Permet d'afficher un message d'erreur
	let errorMessage = $state('');

	// Liste des cours à afficher selon la catégorie choisie
	let filteredLessons = $derived(
		lessons.filter((lesson) => {
			const categoryMatch = selectedCategory === null || lesson.category_id === selectedCategory;

			const levelMatch = selectedLevel === null || selectedLevel === '' || Number(lesson.difficulty) === Number(selectedLevel);

			return categoryMatch && levelMatch;
		})
	);

	// =========================
	// FETCH DES COURS
	// =========================

	onMount(async () => {
		try {
			isLoading = true;
			errorMessage = '';

			// Appel à l'API backend
			const [lessonsResponse, categoriesResponse] = await Promise.all([
				fetch('http://localhost:3000/lessons'),
				fetch('http://localhost:3000/categories')
			]);

			// Vérifie la réponse des cours
			if (!lessonsResponse.ok) {
				throw new Error(`Erreur HTTP lessons : ${lessonsResponse.status}`);
			}

			// Vérifie la réponse des catégories
			if (!categoriesResponse.ok) {
				throw new Error(`Erreur HTTP categories : ${categoriesResponse.status}`);
			}

			// Transformation en JSON
			const lessonsData = await lessonsResponse.json();
			const categoriesData = await categoriesResponse.json();

			// Stockage dans le state
			lessons = lessonsData;
			//console.log($state.snapshot(lessons));
			categories = categoriesData;
			//console.log($state.snapshot(categories));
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
	HERO
	========================= -->

	<section class="hero">
		<h1>EXPLOREZ NOS <span>COURS</span></h1>
		<p>Des formations DIY en ligne pour apprendre, pratiquer et progresser à votre rythme.</p>
	</section>

	<!-- =========================
	FILTRES MOBILE
	========================= -->
	<section class="mobile-filters">
		<!--catégories -->

		<div class="mobile-categories">
			<button
				class="pill"
				class:active={selectedCategory === null}
				onclick={() => (selectedCategory = null)}
				type="button">Tous</button
			>

			{#each categories as category (category.id)}
				<button
					class="pill"
					class:active={selectedCategory === category.id}
					onclick={() => (selectedCategory = category.id)}
					type="button">{category.name}</button
				>
			{/each}
		</div>

		<!-- menu selection niveau sur Mobile -->
		<div class="mobile-sort">
			<select class="sort-select" bind:value={selectedLevel}>
				<option value="">Tous les niveaux</option>
				<option value="1">Débutant</option>
				<option value="2">Intermédiaire</option>
				<option value="3">Avancé</option>
			</select>
		</div>
	</section>

	<!-- =========================
	LAYOUT PRINCIPAL
	colonne gauche = filtre
	colonne droite = cards
	========================= -->
	<div class="content-layout">
		<aside class="sidebar">
			<!-- Filtres desktop uniquement -->
			<Filter
				{categories}
				{selectedCategory}
				{selectedLevel}
				onCategorySelect={(categoryId) => (selectedCategory = categoryId)}
				onLevelSelect={(levelId) => (selectedLevel = levelId)}
			/>
		</aside>
		<section class="lessons">
			{#if isLoading}
				<p class="status-message">Chargement des cours...</p>
			{:else if errorMessage}
				<p class="error-message">{errorMessage}</p>
			{:else if filteredLessons.length === 0}
				<p class="status-message">Aucun cours disponible.</p>
			{:else}
				{#each filteredLessons as lesson (lesson.id)}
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
		box-sizing: border-box;
		overflow-x: hidden;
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
	FILTRE MOBILE
	========================= */
	.mobile-filters {
		display: none;
		width: 100%;
		min-width: 0;
		margin-bottom: 1.5rem;
		box-sizing: border-box;
	}

	.pill {
		flex: 0 0 auto;
		padding: 0.75rem 1.2rem;
		border: none;
		border-radius: 0.45rem;
		background-color: #e4e4e4;
		color: #000000;
		font-size: 0.95rem;
		font-weight: 500;
		cursor: pointer;
		white-space: nowrap;
		box-sizing: border-box;
	}

	.pill.active {
		background-color: #ffb724;
		font-weight: 700;
	}

	.sort-select {
		display: block;
		width: 100%;
		max-width: 100%;
		min-width: 0;
		padding: 0.75rem 1rem;
		border: none;
		border-radius: 0.45rem;
		background-color: #e4e4e4;
		color: #000000;
		font-size: 0.95rem;
		font-weight: 500;
		box-sizing: border-box;
		appearance: none;
		-webkit-appearance: none;
	}

	/* =========================
	   LAYOUT
	========================= */

	.content-layout {
		display: grid;
		grid-template-columns: 240px 1fr;
		gap: 1.5rem;
		align-items: start;
		min-width: 0;
	}

	.sidebar {
		width: 100%;
		min-width: 0;
	}

	/* =========================
	   GRID DES CARDS
	========================= */

	.lessons {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		align-items: start;
		min-width: 0;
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

	.mobile-categories {
		display: flex;
		gap: 0.5rem;
		width: 100%;
		min-width: 0;
		overflow-x: auto;
		overflow-y: hidden;
		padding-bottom: 0.5rem;
		box-sizing: border-box;
		-webkit-overflow-scrolling: touch;
	}
	.mobile-sort {
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
	}

	.lesson-page *,
	.lesson-page *::before,
	.lesson-page *::after {
		box-sizing: border-box;
	}

	@media (max-width: 1100px) {
		.hero h1 {
			font-size: 3.2rem;
		}

		.hero p {
			font-size: 1.15rem;
		}
	}

	@media (max-width: 900px) {
		.lesson-page {
			padding: 1rem;
			overflow-x: hidden;
		}

		.sidebar {
			display: none;
		}

		.mobile-filters {
			display: flex;
			flex-direction: column;
			gap: 0.75rem;
			width: 100%;
			min-width: 0;
		}

		.content-layout {
			grid-template-columns: 1fr;
			min-width: 0;
		}

		.lessons {
			grid-template-columns: 1fr;
			min-width: 0;
		}

		.sort-select {
			width: 100%;
			max-width: 100%;
			min-width: 0;
			margin-left: 0;
		}
	}

	@media (max-width: 800px) {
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
	}

	@media (max-width: 600px) {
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
	}
	@media (max-width: 800px) {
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
	}


	@media (max-width: 600px) {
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
	}
</style>
