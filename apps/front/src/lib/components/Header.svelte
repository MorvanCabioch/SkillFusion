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
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		width: calc(100% - 80px);
		margin: 0 auto;
		padding: 1rem 1.5rem;
		background: #000;
		border-radius: 999px;
	}

	.logo-wrapper {
		display: flex;
		align-items: center;
	}

	.logo {
		display: inline-flex;
		align-items: center;
		color: #ffb724;
		font-size: 1.5rem;
		font-weight: 700;
		text-decoration: none;
	}

	.logo-image {
		display: block;
		height: 2.4rem;
		width: auto;
	}

	.logo-image-mobile {
		display: block;
		height: 3rem;
		width: auto;
	}

	.mobile-logo {
		display: none;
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

	.burger-button,
	.menu-overlay,
	.mobile-panel {
		display: none;
	}

	.user-actions a:hover {
		transform: translateY(-1px);
		transition: transform 0.2s ease;
	}

	@media (max-width: 767px) {
		.site-header {
			padding: 0;
		}

		
		.header-container {
			width: 100%;
			margin: 0;
			padding: 1rem 1.2rem;
			justify-content: center;
			border-radius: 0;
			min-height: 5rem;
		}

		.desktop-logo,
		.main-nav,
		.user-actions {
			display: none;
		}

		.mobile-logo {
			display: inline-flex;
		}

		.burger-button {
			position: absolute;
			top: 50%;
			right: 1.2rem;
			display: flex;
			flex-direction: column;
			justify-content: center;
			gap: 0.34rem;
			width: 2.8rem;
			height: 2.8rem;
			padding: 0;
			border: 0;
			background: transparent;
			transform: translateY(-50%);
			cursor: pointer;
		}
		.burger-line {
			display: block;
			height: 0.2rem;
			background: #fff;
			border-radius: 999px;
			transition:
				transform 0.25s ease,
				opacity 0.25s ease;
		}

		.burger-line--top,
		.burger-line--bottom {
			width: 1.9rem;
		}

		.burger-line--middle {
			width: 1.45rem;
		}

		.burger-button.is-open .burger-line--top {
			transform: translateY(0.54rem) rotate(45deg);
		}

		.burger-button.is-open .burger-line--middle {
			opacity: 0;
		}

		.burger-button.is-open .burger-line--bottom {
			transform: translateY(-0.54rem) rotate(-45deg);
		}

		.menu-overlay {
			position: fixed;
			inset: 0;
			display: block;
			border: 0;
			background: rgba(120, 120, 120, 0.45);
		}

		.mobile-panel {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			display: block;
			padding: 1.4rem 1.5rem 2.3rem;
			background: #000;
			color: #fff;
			border-bottom-left-radius: 2rem;
			border-bottom-right-radius: 2rem;
		}

		.mobile-panel__logo-box {
			display: flex;
			align-items: center;
			justify-content: center;
			margin-bottom: 2rem;
			padding: 1.25rem 1rem;
			border: 1.5px solid #ffb724;
			border-radius: 2rem;
		}

		.mobile-panel__logo {
			display: block;
			height: 3.3rem;
			width: auto;
		}

		.mobile-panel__section + .mobile-panel__section {
			margin-top: 2.2rem;
		}

		.mobile-panel__section h2 {
			margin: 0 0 1.1rem;
			padding-bottom: 0.75rem;
			border-bottom: 3px solid #ffb724;
			font-size: 1rem;
			font-weight: 800;
		}

		.mobile-panel__section ul {
			display: flex;
			flex-direction: column;
			gap: 1rem;
			margin: 0;
			padding: 0;
			list-style: none;
		}

		.mobile-panel__section a {
			color: #fff;
			font-size: 1.15rem;
			font-weight: 500;
			text-decoration: none;
		}
	}
</style>
