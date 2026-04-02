<script>
	// List des variables
	// form
	let username = $state('');
	let mail = $state('');
	let password = $state('');
	let passwordConfirm = $state('');
	// Permet de reset les messages d'érreurs si par exemple l'user fais plusieurs erreurs différentes
	let errorMessage = $state('');
	let successMessage = $state('');

	async function handleSubmit(event) {
		errorMessage = '';
		successMessage = '';
		// Permet d'empecher le comportement de base qui refresh la page quand tu valide de formulaire
		event.preventDefault();

		/////////////////////////////////////////////////
		///////////////// PASSWORD //////////////////////
		/////////////////////////////////////////////////
		// vérification si le password est vide
		if (!password) {
			errorMessage = 'Le mot de passe est obligatoire';
			return;
		}
		// vérification si le confirm passwor est vide
		if (!passwordConfirm) {
			errorMessage = 'La confirmation de mot de passe est obligatoire';
			return;
		}
		// vérification si les password correspondents
		if (password !== passwordConfirm) {
			errorMessage = 'Les mots de passe ne correspondent pas';
			return;
		}
		if (password.length < 8) {
			errorMessage = 'Le mot de passe doit contenir au moins 8 caractères';
			return;
		}
		if (password.length > 30) {
			errorMessage = 'Le mot de passe ne peut pas dépasser 30 caractères';
			return;
		}

		//////////////////////////////////////////////
		///////////////// MAIL /////////////////////
		//////////////////////////////////////////////

		// vérification si l'email contient "@"
		// vérification si le mail est vide
		if (!mail) {
			errorMessage = 'Le mail est obligatoire';
			return;
		}
		if (!mail.includes('@')) {
			errorMessage = "L'email n'est pas valide";
			return;
		}
		//////////////////////////////////////////////
		///////////////// PSEUDO /////////////////////
		//////////////////////////////////////////////
		// vérification si le pseudo est vide
		if (!username) {
			errorMessage = 'Le pseudo est obligatoire';
			return;
		}
		
		// vérification si le pseudo est des lettres, chiffres, '_' ou '-' et aucun espace
		if (!username.match(/^[A-Za-z0-9_-]+$/)) {
			errorMessage =
				"Le pseudo ne doit contenir que des lettres, chiffres, '_' ou '-' et aucun espace";
			return;
		}

		try {
			// On réalise le fetch de la page vers l'api
			const response = await fetch('http://localhost:3000/auth/register', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				// transforme un objet JS en texte JSON pour l’envoyer au backend.
				body: JSON.stringify({
					username,
					mail,
					password,
				})
			});
			// on créer une const pour recevoir la répone de l'api
			const data = await response.json();

			if (!response.ok) {
				errorMessage = data.error || "Erreur lors de l'inscription";
				return;
			}

			successMessage = data.message || 'Inscription réussie';
		} catch (error) {
			errorMessage = 'Erreur réseau ou serveur';
			console.error(error);
		}
	}
</script>

<section class="register_page">
	<header class="hero">
		<h1><span>INSCRIVEZ VOUS</span></h1>
	</header>
	<main>
		<form on:submit={handleSubmit}>
			<div class="message-section">
				{#if errorMessage}
					<p class="error">{errorMessage}</p>
				{/if}

				{#if successMessage}
					<p class="success">{successMessage}</p>
				{/if}
			</div>
			<input type="text" name="username" bind:value={username} placeholder="Pseudonyme" required />
			<input type="email" name="mail" bind:value={mail} placeholder="Email" required />
			<input
				type="password"
				name="password"
				bind:value={password}
				placeholder="Mot de passe, 8 caractères minimum"
				required
			/>
			<input
				type="password"
				name="passwordConfirm"
				bind:value={passwordConfirm}
				placeholder="Confirmer mot de passe"
				required
			/>
			<button class="submit" type="submit">S'inscrire</button>
		</form>
	</main>
</section>

<style>
	.register_page {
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
	.message-section {
		font-family: Helvetica;
		text-align: center;
	}
	.error {
		padding: 1rem;
		border-radius: 5px;
		background-color: rgb(223, 130, 130);
	}
	.success {
		padding: 1rem;
		border-radius: 5px;
		background-color: rgb(129, 222, 132);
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

	/* Responsive */
	/* mobile */
	@media (max-width: 767px) {
		input {
			width: 100%;
			height: 40px;
		}
		.hero h1 {
			font-size: 3rem;
		}
	}
</style>
