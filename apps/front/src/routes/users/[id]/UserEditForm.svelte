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
	<h2>Modifier profil</h2>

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
