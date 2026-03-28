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
		levels = [{ name: 'Débutant' }, { name: 'Intermédiaire' }, { name: 'Avancé' }]
	} = $props();
</script>

<section class="filter-box">
	<!-- =========================
	     GROUPE CATEGORIES
	========================= -->
	<div class="filter-group">
		<div class="filter-group-title">
			<span>Catégories</span>
		</div>

		<ul class="filter-list">
			<!--
				category est un objet
				on affiche donc category.name
			-->
			{#each categories as category (category.name)}
				<li class="filter-item">{category.name}</li>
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
				<li class="filter-item" class:active={index === 0}>
					{level.name}
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	@import '../../styles/variables.css';

	/* Bloc principal du filtre à gauche */
	.filter-box {
		padding: 1rem;
		border-radius: 0.6rem;
		background-color: #ececec;
	}

	/* Titre de chaque groupe */
	.filter-group-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.75rem;
		padding: 0.55rem 0.75rem;
		border-radius: 0.4rem;
		background-color: #ffb724;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.filter-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	/* Reset de liste */
	.filter-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Chaque item du filtre */
	.filter-item {
		padding: 0.45rem 0.6rem;
		margin-bottom: 0.35rem;
		border-radius: 0.35rem;
		font-size: 1rem;
		cursor: pointer;
		transition: background-color 0.2s ease;
	}
	.filter-item:hover {
		background-color: #dcdcdc;
	}

	/* Niveau actif visuellement */
	.filter-item.active {
		background-color: #cfcfcf;
		font-weight: 700;
	}

	/* Ligne séparatrice */
	.divider {
		height: 1px;
		margin: 1rem 0;
		background-color: #b5b5b5;
	}
</style>
