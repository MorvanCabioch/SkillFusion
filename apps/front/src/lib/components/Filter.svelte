<script>
	// =========================
	// DONNÉES DU FILTRE
	// =========================
	// Pour l'instant elles sont statiques.
	// Plus tard, on pourra les brancher sur la vraie data.

	let {
		categories = [
			{ name: 'Menuiserie' },
			{ name: 'Plomberie' },
			{ name: 'Jardinage' },
			{ name: 'Peinture' },
			{ name: 'Décoration' }
		],
		levels = [
			{ name: 'Débutant' },
			{ name: 'Intermédiaire' },
			{ name: 'Avancé' }
		]
	} = $props();
</script>

<section class="filter-box">
	<!-- =========================
	     GROUPE CATEGORIES
	========================= -->
	<div class="filter-group">
		<div class="filter-group-title">
			<span>Bricolage</span>
			<span>▾</span>
		</div>

		<ul class="filter-list">
			<!--
				category est un objet
				on affiche donc category.name
			-->
			{#each categories as category (category.name)}
				<li>{category.name}</li>
			{/each}
		</ul>
	</div>

	<div class="divider"></div>

	<!-- =========================
	     GROUPE NIVEAUX
	========================= -->
	<div class="filter-group">
		<div class="filter-group-title">
			<span>Niveau</span>
		</div>

		<ul class="filter-list">
			<!--
				level est aussi un objet
				on affiche donc level.name
			-->
			{#each levels as level, index (level.name)}
				<li class:active={index === 0}>
					{level.name}
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	@import "../../styles/variables.css";

	/* Bloc principal du filtre à gauche */
	.filter-box {
		padding: 1rem;
		border-radius: 0.4rem;
		background-color: #dcdcdc;
	}

	/* Titre de chaque groupe */
	.filter-group-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.75rem;
		padding: 0.45rem 0.75rem;
		border-radius: 0.35rem;
		background-color: #ffb724;
		font-size: 1.1rem;
		font-weight: 700;
	}

	/* Reset de liste */
	.filter-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Chaque item du filtre */
	.filter-list li {
		margin-bottom: 0.35rem;
		font-size: 1rem;
		cursor: pointer;
	}

	/* Niveau actif visuellement */
	.filter-list li.active {
		display: inline-block;
		padding: 0.1rem 0.4rem;
		border-radius: 0.25rem;
		background-color: #ffb724;
		font-weight: 700;
	}

	/* Ligne séparatrice */
	.divider {
		height: 1px;
		margin: 1rem 0;
		background-color: #8f8f8f;
	}
</style>