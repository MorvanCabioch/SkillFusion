<script>
	// récupère l'utilisateur depuis le parent
	let { user } = $props();

	// champs du formulaire
	let currentPassword = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');

	// états d'interface
	let loading = $state(false);
	let error = $state('');
	let success = $state('');

	// envoi du formulaire
	async function handleSubmit(event) {
		event.preventDefault();

		// reset des messages
		error = '';
		success = '';

		// vérifie que les deux nouveaux mots de passe correspondent
		if (newPassword !== confirmPassword) {
			error = 'Les nouveaux mots de passe ne correspondent pas';
			return;
		}

		try {
			loading = true;

			// appel API
			const res = await fetch(`http://localhost:3000/auth/users/${user.id}/password`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					currentPassword,
					newPassword
				})
			});

			const result = await res.json();

			// gestion erreur API
			if (!res.ok) {
				throw new Error(result.error || 'Erreur lors du changement de mot de passe');
			}

			// message succès
			success = result.message;

			// vide les champs après succès
			currentPassword = '';
			newPassword = '';
			confirmPassword = '';
		} catch (err) {
			console.error(err);
			error = err.message;
		} finally {
			loading = false;
		}
	}
</script>

<form onsubmit={handleSubmit}>
	<h2>Changer le mot de passe</h2>

	<label for="currentPassword">Mot de passe actuel</label>
	<input
		id="currentPassword"
		type="password"
		bind:value={currentPassword}
		required
	/>

	<label for="newPassword">Nouveau mot de passe</label>
	<input
		id="newPassword"
		type="password"
		bind:value={newPassword}
		required
	/>

	<label for="confirmPassword">Confirmer le nouveau mot de passe</label>
	<input
		id="confirmPassword"
		type="password"
		bind:value={confirmPassword}
		required
	/>

	<button type="submit" disabled={loading}>
		{#if loading}
			Enregistrement...
		{:else}
			Changer le mot de passe
		{/if}
	</button>

	{#if error}
		<p>{error}</p>
	{/if}

	{#if success}
		<p>{success}</p>
	{/if}
</form>