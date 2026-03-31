<script>
	// Le composant reçoit un seul cours
	let { lesson } = $props();
	const difficultyMap = {
		1: 'Débutant',
		2: 'Intermédiaire',
		3: 'Avancé'
	};
</script>

<article class="card-container">
	<!-- =========================
	IMAGE
	Pour l'instant placeholder
	========================= -->
	<div class="card-img-placeholder">
		<span>Image</span>
	</div>

	<!-- =========================
	CONTENU TEXTE
	========================= -->
	<div class="card-content">
		<div class="card-heading">
			<p class="card-category">{lesson.category?.name} :</p>
			<h3 class="card-title">{lesson.title}</h3>
		</div>

		<p class="card-description">
			{lesson.description}
		</p>

		<p class="card-difficulty">
			Niveau : {difficultyMap[Number(lesson.difficulty)]}

			<a class="card-btn" href={`/lessons/${lesson.id}`}>Voir le cours</a>
		</p>
	</div>
</article>

<style>
	@import '../../styles/variables.css';

	/* =========================
	CARD GLOBALE
	========================= */

	.card-container {
		display: flex;
		flex-direction: column;
		width: 100%;
		overflow: hidden;
		border-radius: 1rem;
		background-color: var(--color-light);
		box-sizing: border-box;
	}
	.card-container:hover {
		transform: translateY(-3px);
		transition: transform 0.2s ease;
	}
	/* =========================
	IMAGE
	========================= */

	.card-img-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 11rem;
		background-color: #d9d9d9;
		font-size: 1rem;
		font-weight: 700;
	}

	/* =========================
	CONTENU
	========================= */

	.card-content {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: 1rem;
	}

	.card-heading {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.card-category {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 700;
		line-height: 1.2;
	}

	.card-title {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 700;
		line-height: 1.2;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.card-description {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.5;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.card-difficulty {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 700;
	}

	/* =========================
	   BOUTON
	========================= */

	.card-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		min-height: 2.8rem;
		margin-top: 0.25rem;
		padding: 0.75rem 1rem;
		border-radius: 0.7rem;
		background-color: var(--color-primary);
		color: #000000;
		font-size: 1rem;
		font-weight: 700;
		text-decoration: none;
		box-sizing: border-box;
	}
	.card-btn:hover {
		filter: brightness(0.95);
	}
	/* =========================
	   RESPONSIVE
	========================= */

	@media (max-width: 900px) {
		.card-img-placeholder {
			height: 10rem;
		}

		.card-content {
			padding: 0.9rem;
		}

		.card-title {
			font-size: 1.2rem;
		}

		.card-category {
			font-size: 0.9rem;
		}

		.card-description,
		.card-difficulty,
		.card-btn {
			font-size: 0.95rem;
		}
	}
</style>
