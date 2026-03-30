<script>
	// récupération des props (Svelte 5)
	let { user } = $props();

	// states locaux pour les inputs (pré-remplis)
	let username = $state(user.username);
	

	// fonction au submit
	function handleSubmit(e) {
		e.preventDefault();

		// pour l’instant on debug juste
		console.log('Update user :', {
			username,
			mail
		});
	}
</script>

<form onsubmit={handleSubmit}>
	<h2>Modifier profil</h2>

	<!-- champ username -->
	<label>Username</label>
	<input type="text" bind:value={username} required />

	
	
	<button type="submit">Enregistrer</button>
</form>
