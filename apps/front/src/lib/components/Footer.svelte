<script>
	// Import de l'image depuis le dossier assets
	import logo from '$lib/assets/logo.svg';
</script>

<footer class="site-footer">
	<div class="footer-container">
		<!-- Logo -->
		<div class="footer-brand">
			<a href="/" class="footer-logo">
				<img src={logo} alt="Logo SkillFusion" />
				
			</a>
		</div>

		<!-- Colonne aide -->
		<section class="footer-column">
			<h3>Aide</h3>
			<nav>
				<ul>
					<li><a href="/contact">Nous contacter</a></li>
					<li><a href="/plan-du-site">Plan du site</a></li>
				</ul>
			</nav>
		</section>

		<!-- Colonne explorer -->
		<section class="footer-column">
			<h3>Explorer</h3>
			<nav>
				<ul>
					<li><a href="/">Accueil</a></li>
					<li><a href="/parcourir">Parcourir</a></li>
					<li><a href="/cours">Mes cours</a></li>
					<li><a href="/forum">Forum</a></li>
				</ul>
			</nav>
		</section>

		<!-- Colonne mentions légales -->
		<section class="footer-column">
			<h3>Mentions légales</h3>
			<nav>
				<ul>
					<li><a href="/a-propos">A propos</a></li>
					<li><a href="/confidentialite">Confidentialité</a></li>
					<li><a href="/conditions">Conditions Générales</a></li>
				</ul>
			</nav>
		</section>
	</div>
</footer>

<style>
	.site-footer {
		padding: 4rem 2rem 3rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
	}

	.footer-container {
		max-width: 1200px;
		margin: 0 auto;
		padding-top: 2rem;
		border-top: 1px solid #d9d9d9;

		display: grid;
		grid-template-columns: 1.1fr 1fr 1fr 1.2fr;
		gap: 3rem;
	}

	.footer-brand {
		display: flex;
		align-items: flex-start;
	}

	.footer-logo {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
		text-decoration: none;
	}

	.footer-logo img {
		width: 200px;
		height: auto;
	}

	
	

	.footer-column h3 {
		margin: 0 0 1.5rem;
		color: #000000;
		font-size: 1.2rem;
		font-weight: 700;
	}

	.footer-column ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.footer-column li + li {
		margin-top: 1rem;
	}

	.footer-column a {
		color: #000000;
		font-size: 1rem;
		font-weight: 400;
		text-decoration: none;
	}

	.footer-column a:hover {
		color: #ffb724;
	}

/* =========================
TABLETTE
========================= */

@media (max-width: 900px) {
	.site-footer {
		padding: 3rem 1.5rem 2.5rem;
	}

	.footer-container {
		grid-template-columns: repeat(2, 1fr);
		gap: 2.5rem 2rem;
	}

	.footer-logo img {
		width: 170px;
	}
}

/* =========================
MOBILE
========================= */

@media (max-width: 600px) {
	.site-footer {
		padding: 2rem 1rem 1.5rem;
	}

	.footer-container {
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem 1rem;
		padding-top: 1.5rem;
		text-align: center;
	}

	.footer-brand {
		justify-content: center;
	}

	.footer-logo {
		align-items: center;
	}

	.footer-logo img {
		width: 150px;
	}

	.footer-column h3 {
		margin-bottom: 0.6rem;
		font-size: 1rem;
		font-weight: 700;
	}

	.footer-column li + li {
		margin-top: 0.4rem;
	}

	.footer-column a {
		font-size: 0.85rem;
		line-height: 1.3;
	}
}
</style>