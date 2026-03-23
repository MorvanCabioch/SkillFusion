<script>
	//logique a venir
</script>

<header class="site-header">
	<div class="header-container">
		<!-- logo/nom du site -->
		<div class="logo-wrapper">
			<a class="logo" href="/">SkillFusion</a>
		</div>
		<!-- navigation -->
		<nav class="main-nav">
			<a href="/">Accueil</a>
			<a href="/cours">Mes cours</a>
			<a href="/forum">Forum</a>
		</nav>

		<!-- profil utilisateur -->
		<div class="user-actions">
			<a class="login" href="/login">Connexion</a>
			<a class="signup" href="/signup">Inscription</a>
		</div>
	</div>
</header>

<style>
/* CSS pour le header */
    .site-header {
        padding: 2rem 2rem 1.5rem;
        font-family: Helvetica, Arial, sans-serif;
    }

    .header-container {
        max-width: 1200px;
        margin: 0% auto;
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

    .main-nav a  {
        color: #fbf8fa;
        font-size: 1rem;
        font-weight: 500;
        text-decoration: none;
        transition: color 0.2s ease;
    }

    .user-actions {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .user-actions a{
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
		opacity: 0.85;
	}

	.user-actions a:hover {
		transform: translateY(-1px);
		transition: transform 0.2s ease;
	}
</style>
