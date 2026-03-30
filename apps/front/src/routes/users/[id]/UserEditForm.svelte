<script>
	// récupération des props (Svelte 5)
	let { user, onSave } = $props();

	// states locaux pour les inputs (pré-remplis)
	let username = $state(user.username);

	// états d'interface
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	// fonction au submit
	async function handleSubmit(e) {
		e.preventDefault();

        // reset des messages
		error = '';
		success = '';

		try {
			loading = true;

			// appel API
			const res = await fetch(`http://localhost:3000/auth/users/${user.id}`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					username
				})
			});

			// récupère la réponse json
			const result = await res.json();

			// si erreur backend
			if (!res.ok) {
				throw new Error(result.error || 'Erreur lors de la mise à jour');
			}

			// message succès
			success = result.message;

			// prévient le parent avec le user mis à jour
			onSave(result.data);
		} catch (err) {
			console.error(err);
			error = err.message;
		} finally {
			loading = false;
		}
	}


</script>

<form onsubmit={handleSubmit}>
	

	<!-- champ username -->
	<label for="username">Nom d'utilisateur</label>
	<input id="username" type="text" bind:value={username} required />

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

	form h2 {
		margin: 0;
		color: #000000;
		font-size: 1.2rem;
		font-weight: 700;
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
