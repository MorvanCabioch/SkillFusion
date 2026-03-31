<script>
	// =========================
	// DONNÉES DU FILTRE
	// =========================
	// Pour l'instant elles sont statiques.
	// Plus tard, on pourra les brancher sur la vraie data.

	let {
		categories = [],
		selectedCategory = null,
		selectedLevel = null,
		onCategorySelect = () => {},
		onLevelSelect = () => {},
		levels = [{ id: 1, name: 'Débutant' }, { id: 2, name: 'Intermédiaire' }, { id: 3, name: 'Avancé' }]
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
			<!--Option "Tous"
			null = aucune catégorie sélectionnée-->
			<li>
				<button
					type="button"
					class="filter-item"
					class:active={selectedCategory === null}
					onclick={() => onCategorySelect(null)}>Tous</button
				>
			</li>

			<!--Liste des catégories venant de l'API-->
			{#each categories as category (category.id)}
				<li>
					<button
						type="button"
						class="filter-item"
						class:active={selectedCategory === category.id}
						onclick={() => onCategorySelect(category.id)}>{category.name}</button
					>
				</li>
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
			<ul class="filter-list">
				<li>
					<button
						type="button"
						class="filter-item"
						class:active={selectedLevel === null}
						onclick={() => onLevelSelect(null)}>Tous</button
					>
				</li>

				{#each levels as level (level.id)}
					<li>
						<button
							type="button"
							class="filter-item"
							class:active={selectedLevel === level.id}
							onclick={() => onLevelSelect(level.id)}>{level.name}</button>
					</li>
				{/each}
			</ul>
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
		display: block;
		width: 100%;
		padding: 0.45rem 0.6rem;
		margin-bottom: 0.35rem;
		border: none;
		border-radius: 0.35rem;
		background: transparent;
		text-align: left;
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
