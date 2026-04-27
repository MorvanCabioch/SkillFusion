<script>
	// récupération des props (Svelte 5)
	let { user, onSave } = $props();

	// states locaux pour les inputs (pré-remplis)
	let username = $state(user.username);
	let image = $state(user.image ?? '#');

	// états d'interface
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	// fonction au submit
	async function handleSubmit() {
		error = '';
		success = '';

		try {
			loading = true;

			const token = localStorage.getItem('token');

			if (!token) {
				throw new Error('Vous devez être connecté');
			}

			// appel API
			const res = await fetch(`http://localhost:3000/auth/users/${user.id}`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					username,
					image
				})
			});

			// récupère la réponse json
			const result = await res.json();

			// si erreur backend
			if (!res.ok) {
				throw new Error(result.error || 'Erreur lors de la mise à jour');
			}

			success = result.message || 'Profil mis à jour';

			// récupère le user mis à jour selon la forme renvoyée par l'API
			const updatedUser = result.user ?? result.data ?? result;

			// prévient le parent avec le user mis à jour
			if (typeof onSave === 'function') {
				onSave(updatedUser);
			}
		} catch (err) {
			console.error(err);
			error = err.message;
		} finally {
			loading = false;
		}
	}
</script>

<form
	onsubmit={(e) => {
		e.preventDefault();
		handleSubmit();
	}}
>
	<!-- champ username -->
	<label for="username">Nom d'utilisateur</label>
	<input id="username" type="text" bind:value={username} required />

	<!-- champ image -->
	<label for="image">Photo de profil (URL)</label>
	<input id="image" type="text" bind:value={image} placeholder="https://exemple.com/photo.jpg" />

	<button type="submit" disabled={loading}>
		{#if loading}
			Enregistrement...
		{:else}
			Enregistrer
		{/if}
	</button>

	{#if error}
		<p>{error}</p>
	{/if}

	{#if success}
		<p>{success}</p>
	{/if}
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		font-family: Helvetica, Arial, sans-serif;
	}

	label {
		color: #000000;
		font-size: 0.95rem;
		font-weight: 600;
	}

	input {
		padding: 0.85rem 1rem;
		border: none;
		border-radius: 0.75rem;
		background-color: #ffffff;
		color: #000000;
		font-size: 0.95rem;
	}

	input:focus {
		outline: 2px solid #ffb724;
	}

	button {
		padding: 0.85rem 1rem;
		border: none;
		border-radius: 0.75rem;
		background-color: #ffb724;
		color: #000000;
		font-size: 0.95rem;
		font-weight: 700;
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	p {
		margin: 0;
		font-size: 0.95rem;
	}
</style>
