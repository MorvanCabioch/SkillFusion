<script>
	// Le composant reçoit un seul cours
	let { lesson } = $props();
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
			Niveau : {lesson.difficulty}
		</p>

		<a class="card-btn" href={`/lessons/${lesson.id}`}>Voir le cours</a>
	</div>
</article>

<style>
	@import "../../styles/variables.css";

	/* =========================
	   CARD GLOBALE
	========================= */

	.card-container {
		display: flex;
		flex-direction: column;
		width: 100%;
		overflow: hidden;
		border-radius: 0.6rem;
		background-color: var(--color-light);
		box-sizing: border-box;
	}

	/* =========================
	   IMAGE
	========================= */

	.card-img-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 10rem;
		background-color: #d9d9d9;
		font-weight: bold;
	}

	/* =========================
	   CONTENU
	========================= */

	.card-content {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 1rem;
	}

	.card-heading {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.card-category {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 700;
		line-height: 1.2;
	}

	.card-title {
		margin: 0;
		font-size: 1.45rem;
		font-weight: 400;
		line-height: 1.2;
	}

	.card-description {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.4;
	}

	.card-difficulty {
		margin: 0;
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
		margin-top: 0.5rem;
		border-radius: 0.45rem;
		background-color: var(--color-primary);
		color: #000000;
		font-size: 1rem;
		font-weight: 700;
		text-decoration: none;
		box-sizing: border-box;
	}

	/* =========================
	   RESPONSIVE
	========================= */

	@media (max-width: 900px) {
		.card-title {
			font-size: 1.25rem;
		}

		.card-category {
			font-size: 1rem;
		}
	}
</style>