<script>
	import { onMount } from 'svelte';
	import { goto, afterNavigate } from '$app/navigation';
	//import du logo
	import logo from '$lib/assets/logo.svg';

	// Etat du menu mobile ouvert/fermé
	let isMenuOpen = $state(false);

	// Etat utilisateur connecté ou non
	let isLoggedIn = $state(false);

	let connectedUser = $state(null);

	// Liens de navigation pour le menu mobile
	const navigationLinks = [
		{ name: 'Accueil', href: '/' },
		{ name: 'Cours', href: '/lessons' },
	];


    onMount(() => {
		const storedUser = localStorage.getItem('user');

		if (storedUser) {
			connectedUser = JSON.parse(storedUser);
			isLoggedIn = true;
		}
	});

	// Liens user
	const accountLinks = $derived(
		isLoggedIn && connectedUser
			? [
					{ name: 'Mon compte', href: `/users/${connectedUser.id}` },
					{ name: 'Mes cours', href: `/users/${connectedUser.id}/my-lessons` },
					{ name: 'Déconnexion', href: '#' }
				]
			: [
					{ name: 'Connexion', href: '/login' },
					{ name: 'Inscription', href: '/register' }
				]
	);

	// Liens divers
	const otherLinks = [
		{ name: 'Contact', href: '/contact' },
		{ name: 'Mentions légales', href: '/mentions-legales' }
	];

	// Fonction pour relire l'utilisateur depuis le localStorage
	function syncUserFromLocalStorage() {
		const storedUser = localStorage.getItem('user');

		if (storedUser) {
			connectedUser = JSON.parse(storedUser);
			isLoggedIn = true;
		} else {
			connectedUser = null;
			isLoggedIn = false;
		}
	}


		onMount(() => {
		syncUserFromLocalStorage();
	});

	// Se relance après chaque navigation SvelteKit
	afterNavigate(() => {
		syncUserFromLocalStorage();
	});

	// Ouvre / ferme le menu burger
	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	// Ferme le menu (clic sur lien ou overlay)
	function closeMenu() {
		isMenuOpen = false;
	}

	function handleLogout() {
		localStorage.removeItem('user');
		connectedUser = null;
		isLoggedIn = false;
		isMenuOpen = false;
		goto('/login');
	}
</script>

<header class="site-header">
	<div class="header-container">
		<!-- logo/nom du site -->
		<div class="logo-wrapper">
			<a class="logo desktop-logo" href="/" aria-label="Retour à l'accueil">
				<span>SkillFusion</span>
				<!-- <img src={logo} alt="Logo SkillFusion" class="logo-image" /> -->
			</a>

			<!-- logo mobile-->
			<a class="logo mobile-logo" href="/" aria-label="Retour à l'accueil">
				<img src={logo} alt="Logo SkillFusion" class="logo-image-mobile" />
			</a>
		</div>
		<!-- navigation -->
		<nav class="main-nav" aria-label="Navigation principale">
			<a href="/">Accueil</a>
			<a href="/lessons">Cours</a>
		</nav>

		<!-- profil utilisateur -->
		<div class="user-actions">
			{#if isLoggedIn && connectedUser}
				<a class="login" href={`/users/${connectedUser.id}`}>Mon compte</a>
				<button class="signup logout-button" type="button" onclick={handleLogout}>
					Déconnexion
				</button>
			{:else}
				<a class="login" href="/login">Connexion</a>
				<a class="signup" href="/register">Inscription</a>
			{/if}
		</div>

		<!-- bouton burger mobile -->
		<button
			class="burger-button"
			class:is-open={isMenuOpen}
			type="button"
			aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
			aria-expanded={isMenuOpen}
			onclick={toggleMenu}
		>
			<span class="burger-line burger-line--top"></span>
			<span class="burger-line burger-line--middle"></span>
			<span class="burger-line burger-line--bottom"></span>
		</button>
	</div>

	<!--Le menu mobile n'existe dans le DOM que si isMenuOpen vaut true-->

	{#if isMenuOpen}
		<button class="menu-overlay" type="button" aria-label="Fermer le menu" onclick={closeMenu}
		></button>

		<!-- Panneau mobile -->
		<div class="mobile-panel">
			<div class="mobile-panel__logo-box">
				<a href="/" aria-label="Retour à l'acceuil" onclick={closeMenu}>
					<img src={logo} alt="Logo SkillFusion" class="mobile-panel__logo" />
				</a>
			</div>

			<!-- Section navigation-->
			<section class="mobile-panel__section">
				<h2>NAVIGATION</h2>

				<ul>
					{#each navigationLinks as link (link.href)}
						<li>
							<a href={link.href} onclick={closeMenu}>
								{link.name}
							</a>
						</li>
					{/each}
				</ul>
			</section>

			<!-- Section compte -->
			<section class="mobile-panel__section">
				<h2>UTILISATEUR</h2>

				<ul>
					{#each accountLinks as link (link.name)}
						<li>
							{#if link.name === 'Déconnexion'}
								<button type="button" class="mobile-link-button" onclick={handleLogout}>
									{link.name}
								</button>
							{:else}
								<a href={link.href} onclick={closeMenu}>
									{link.name}
								</a>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<section class="mobile-panel__section">
				<h2>AUTRES</h2>

				<ul>
					{#each otherLinks as link (link.href)}
						<li>
							<a href={link.href} onclick={closeMenu}>
								{link.name}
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
		position: relative;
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
		height: 9rem;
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

	.user-actions a, 
	.user-actions button {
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

	.user-actions a:hover,
	.user-actions button:hover {
		transform: translateY(-1px);
		transition: transform 0.2s ease;
	}

	.logout-button {
		border: none;
		cursor: pointer;
		font-family: inherit;
	}

	.mobile-link-button {
		padding: 0;
		border: none;
		background: none;
		color: #fff;
		font-size: 1.15rem;
		font-weight: 500;
		font-family: inherit;
		text-decoration: none;
		cursor: pointer;
	}

	@media (max-width: 767px) {
		.site-header {
			padding: 0.3rem 0;
		}

		.header-container {
			width: calc(100% - 32px);
			margin: 0 auto;
			padding: 0.1rem 0.8rem;
			min-height: 0;
			border-radius: 2rem;
			justify-content: center;
		}

		.desktop-logo,
		.main-nav,
		.user-actions {
			display: none;
		}

		.mobile-logo {
			display: flex;
			align-items: center;
		}

		.logo-image-mobile {
			height: 5rem;
			width: auto;
			display: block;
		}

		.burger-button {
			position: absolute;
			top: 50%;
			right: 1rem;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 0.28rem;
			width: 2.9rem;
			height: 2.9rem;
			padding: 0;
			border: 0;
			background: transparent;
			transform: translateY(-50%);
			cursor: pointer;
			z-index: 110;
		}

		.burger-line {
			display: block;
			height: 0.18rem;
			margin: 0 auto;
			background: #fff;
			border-radius: 999px;
			transition:
				transform 0.25s ease,
				opacity 0.25s ease;
		}

		.burger-line--top,
		.burger-line--bottom {
			width: 1.5rem;
		}

		.burger-line--middle {
			width: 1.15rem;
		}

		.burger-button.is-open .burger-line--top {
			transform: translateY(0.5rem) rotate(45deg);
		}

		.burger-button.is-open .burger-line--middle {
			opacity: 0;
		}

		.burger-button.is-open .burger-line--bottom {
			transform: translateY(-0.5rem) rotate(-45deg);
		}

		.menu-overlay {
			position: fixed;
			inset: 0;
			display: block;
			border: 0;
			background: rgba(0, 0, 0, 0.3);
			z-index: 90;
			backdrop-filter: blur(4px);
			-webkit-backdrop-filter: blur(4px);
		}

		.mobile-panel {
			position: absolute;
			top: 100%;
			left: 12px;
			right: 12px;
			display: block;
			padding: 1.8rem 1.5rem 3.2rem;
			background: #000;
			color: #fff;
			border-radius: 2.2rem;
			z-index: 100;
			min-height: 85vh;
		}

		.mobile-panel__logo-box {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 100%;
			margin-bottom: 2.2rem;
			padding: 0.9rem 1rem;
			border: 1.5px solid #ffb724;
			border-radius: 2.2rem;
			box-sizing: border-box;
		}
		.mobile-panel__logo {
			display: block;
			height: 4.8rem;
			width: auto;
			margin: 0 auto;
		}

		.mobile-panel__section + .mobile-panel__section {
			margin-top: 3rem;
		}

		.mobile-panel__section h2 {
			margin: 0 0 1.35rem;
			padding-bottom: 0.9rem;
			border-bottom: 3px solid #ffb724;
			font-size: 1.1rem;
			font-weight: 900;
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
