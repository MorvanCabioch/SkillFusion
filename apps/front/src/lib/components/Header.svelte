<script>
	//import du logo
	import logo from '$lib/assets/logo.svg';

	// Etat du menu mobile ouvert/fermé
	let isMenuOpen = false;

	// Liens de navigation pour le menu mobile
	const navigationLinks = [
		{ name: 'Accueil', href: '/' },
		{ name: 'Mes cours', href: '/cours' },
		{ name: 'Forum', href: '/forum' }
	];

	// Liens user
	const accountLinks = [
		{ name: 'Connexion', href: '/login' },
		{ name: 'Inscription', href: '/signup' }
	];

	// ouvre /ferme le menu burger
	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}
	// Ferme le menu (clic sur lien ou overlay)
	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<header class="site-header">
	<div class="header-container">
		<!-- logo/nom du site -->
		<div class="logo-wrapper">
			<a class="logo desktop-logo" href="/" aria-label="Retour à l'accueil">
				<img src={logo} alt="Logo SkillFusion" class="logo-image" />
			</a>

			<!-- logo mobile-->
			<a class="logo mobile-logo" href="/" aria-label="Retour à l'accueil">
				<img src={logo} alt="Logo SkillFusion" class="logo-image-mobile" />
			</a>
		</div>
		<!-- navigation -->
		<nav class="main-nav" aria-label="Navigation principale">
			<a href="/">Accueil</a>
			<a href="/cours">Mes cours</a>
			<a href="/forum">Forum</a>
		</nav>

		<!-- profil utilisateur -->
		<div class="user-actions">
			<a class="login" href="/login">Connexion</a>
			<a class="signup" href="/signup">Inscription</a>
		</div>

		<!-- bouton burger mobile -->
		<button
			class="burger-button"
			class:is-open={isMenuOpen}
			type="button"
			aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
			aria-expanded={isMenuOpen}
			on:click={toggleMenu}
		>
			<span class="burger-line top"></span>
			<span class="burger-line middle"></span>
			<span class="burger-line bottom"></span>
		</button>
	</div>

	<!--Le menu mobile n'existe dans le DOM que si isMenuOpen vaut true-->

	{#if isMenuOpen}
		<button class="menu-overlay" type="button" aria-label="Fermer le menu" on:click={closeMenu}
		></button>

		<!-- Panneau mobile -->
		<div class="mobile-panel">
			<div class="mobile-panel__logo-box">
				<a href="/" aria-label="Retour à l'acceuil" on:click={closeMenu}>
					<img src={logo} alt="Logo SkillFusion" class="mobile-panel__logo" />
				</a>
			</div>

			<!-- Section navigation-->
			<section class="mobile-panel__section">
				<h2>NAVIGATION</h2>

				<ul>
					{#each navigationLinks as link (link.href)}
						<li>
							<a href={link.href} on:click={closeMenu}>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</section>

			<!-- Section compte -->
			<section class="mobile-panel__section">
				<h2>COMPTE</h2>

				<ul>
					{#each accountLinks as link (link.href)}
						<li>
							<a href={link.href} on:click={closeMenu}>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</section>
		</div>
	{/if}
</header>

<style>
	/* CSS pour le header */
	.site-header {
		padding: 2rem 2rem 1.5rem;
		font-family: Helvetica, Arial, sans-serif;
	}

	.header-container {
		width: calc(100% - 80px);
		margin: 0 auto;
		padding: 1rem 1.5rem;
		background-color: black;
		border-radius: 999px;

		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.logo {
		color: #ffb724;
		font-size: 1.5rem;
		font-weight: 700;
		text-decoration: none;
	}
	.main-nav {
		display: flex;
		align-items: center;
		gap: 3rem;
	}
	.main-nav a {
		color: #fbf8fa;
		font-size: 1.1rem;
		font-weight: 700;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.user-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.user-actions a {
		padding: 0.75rem 1.25rem;
		border-radius: 999px;
		font-size: 0.95rem;
		font-weight: 700;
		text-decoration: none;
	}

	.login {
		background-color: #ffb724;
		color: #000000;
	}

	.signup {
		background-color: #fbf8fa;
		color: #000000;
	}

	.logo:hover,
	.main-nav a:hover {
		color: #ffb724;
	}

	.user-actions a:hover {
		transform: translateY(-1px);
		transition: transform 0.2s ease;
	}
</style>
