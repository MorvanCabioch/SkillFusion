<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import UserEditForm from './UserEditForm.svelte';
	import UserCard from './UserCard.svelte';
	import PasswordForm from './PasswordForm.svelte';

	let user = $state(null);
	let loading = $state(true);
	let error = $state('');
	let isEditing = $state(false);

	onMount(async () => {
		try {
			// on récupère l'id dans l'url
			const id = page.params.id;

			// appel API
			const response = await fetch(`http://localhost:3000/auth/users/${id}`);

			// si la réponse n'est pas OK, on déclenche une erreur
			if (!response.ok) {
				throw new Error('Impossible de récupérer le profil utilisateur');
			}

			// on transforme la réponse en JSON
			user = await response.json();
		} catch (err) {
			console.error(err);
			error = err.message;
		} finally {
			loading = false;
		}
	});

	function handleUserSave(updatedUser) {
		// remplace les anciennes données par les nouvelles
		user = updatedUser;

		// ferme le mode édition
		isEditing = false;
	}
</script>

{#if loading}
	<p>Chargement du profil...</p>
{:else if error}
	<p>{error}</p>
{:else if user}
	{#if isEditing}
		<UserEditForm {user} onSave={handleUserSave} />
		<PasswordForm {user} />

		<button onclick={() => (isEditing = false)}> Annuler </button>
	{:else}
		<UserCard {user} />

		<button onclick={() => (isEditing = true)}> Modifier le profil </button>
	{/if}
{/if}
