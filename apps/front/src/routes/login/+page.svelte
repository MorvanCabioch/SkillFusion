<script>
	import { goto } from '$app/navigation';

	// variables liées aux champs du formulaire
	let userEmail = $state('');
	let userPassword = $state('');

	// messages d'interface
	let error = $state('');
	let success = $state('');

	// état de chargement pour désactiver le bouton pendant l'appel API
	let loading = $state(false);

	// fonction appelée quand on envoie le formulaire
	async function handleSubmit(e) {
		// empêche le rechargement HTML classique de la page
		e.preventDefault();
        console.log('submit lancé');
console.log('email :', userEmail);
console.log('password :', userPassword);

		// on reset les anciens messages avant une nouvelle tentative
		error = '';
		success = '';

		try {
			// on passe le bouton en mode chargement
			loading = true;

			// appel API vers la route login du backend
			const response = await fetch('http://localhost:3000/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					// ATTENTION : le backend attend "mail" et pas "email"
					mail: userEmail,
					password: userPassword
				})
			});

			// on transforme la réponse en JSON
			const result = await response.json();

			// si le backend renvoie une erreur
			if (!response.ok) {
				throw new Error(result.error || 'Erreur de connexion');
			}

			// message de succès affiché à l'utilisateur
			success = result.message;

			// on stocke l'utilisateur connecté dans le localStorage
			// ici le backend renvoie le user dans "data"
			localStorage.setItem('user', JSON.stringify(result.data));

			// debug temporaire pour vérifier ce qu'on récupère
			console.log('Utilisateur connecté :', result.data);

			// redirection vers la page de profil de l'utilisateur connecté
			goto(`/users/${result.data.id}`);
			
		} catch (err) {
			// en cas d'erreur, on affiche le message
			console.error(err);
			error = err.message;
		} finally {
			// quoi qu'il arrive, on enlève le mode chargement
			loading = false;
		}
	}
</script>

<section class="login_page">
	<header class="hero">
		<h1><span>CONNECTEZ VOUS</span></h1>
	</header>
	<main>
		<form onsubmit={handleSubmit}>
			<input type="email" name="email" bind:value={userEmail} placeholder="Email" required />
			<input
				type="password"
				name="password"
				bind:value={userPassword}
				placeholder="Mot de passe"
				required
			/>
			<button class="submit" type="submit" disabled={loading}>
				{#if loading}
					Connexion...
				{:else}
					Se connecter
				{/if}
			</button>
		</form>
        {#if error}
	<p class="error-message">{error}</p>
{/if}

{#if success}
	<p class="success-message">{success}</p>
{/if}
		<h2 class="forgot_password" href="/forgotpassword">Mot de passe oublié?</h2>
	</main>
</section>

<style>
	.login_page {
		max-width: 1000px;
		margin: 0 auto;
		padding: 1rem 2rem 4rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #ffffff;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	/* =========================
	HERO
========================= */

	.hero {
		margin-bottom: 2.5rem;
		text-align: center;
	}

	.hero h1 {
		margin: 0 0 1rem;
		color: #000000;
		font-size: 4rem;
		font-weight: 700;
		line-height: 1.05;
	}

	.hero span {
		display: inline-block;
		padding: 0.1rem 0.35rem;
		border-radius: 0.4rem;
		background-color: #ffb724;
	}

	form {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 30px;
	}
	input {
		width: 500px;
		height: 40px;
		border-radius: 10px;
		border: 1px solid #e2e2e2;
		font: 1rem;
		padding-left: 1rem;
	}
	input::placeholder {
		color: gray;
		font-size: 14px;
		padding-left: 1rem;
		opacity: 40%;
	}
	.submit {
		background-color: #ffb724;
		border: 1px solid #e2e2e2;
		width: 30vh;
		height: 8vh;
		border-radius: 10px;
		font-size: 1rem;
	}

	.submit:hover {
		cursor: pointer;
		text-decoration: underline;
	}
	.forgot_password {
		font-size: 1rem;
		text-align: center;
	}
	.forgot_password:hover {
		cursor: pointer;
		text-decoration: underline;
	}

	/* Responsive */
	/* mobile */
	@media (max-width: 767px) {
		.form {
			width: 80vh;
		}
		input {
			width: 100%;
			height: 40px;
		}
		.video-infos {
			display: flex;
			flex-direction: column;
			align-items: center;
		}
		.hero h1 {
			font-size: 3rem;
		}
	}
</style>
