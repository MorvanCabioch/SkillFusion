<script>
	import { onMount } from 'svelte';
	import UserEditForm from '../../../lib/components/UserEditForm.svelte';
	import UserCard from '../../../lib/components/UserCard.svelte';
	import PasswordForm from '../../../lib/components/PasswordForm.svelte';

	let user = $state(null);
	let loading = $state(true);
	let error = $state('');
	let isEditing = $state(false);

	onMount(async () => {
		try {
			const token = localStorage.getItem('token');

			if (!token) {
				throw new Error('Vous devez être connecté');
			}
		

			// appel API
			const response = await fetch(`http://localhost:3000/auth/users/me`, {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});

			const result = await response.json();

			// si la réponse n'est pas OK, on déclenche une erreur
			if (!response.ok) {
				throw new Error(result.error || 'Impossible de récupérer le profil utilisateur');
			}

			// on transforme la réponse en JSON
			user = result.data;
		} catch (err) {
			console.error(err);
			error = err.message;
		} finally {
			loading = false;
		}
        
	});

	function handleUserSave(updatedUser) {
		// sécurité : si la réponse est vide, on ne casse pas la page
		if (!updatedUser) return;

		// fusion avec l'ancien user au lieu de tout remplacer
		user = {
			...user,
			...updatedUser
		};

		// ferme le mode édition
		isEditing = false;
	}
</script>

{#if loading}
	<p class="status-message">Chargement du profil...</p>
{:else if error}
	<p class="error-message">{error}</p>
{:else if user}
	<section class="profile-page">
		<!-- PROFIL -->
		<div class="block">
			<h2><span>Profil</span></h2>
			<UserCard {user} />
		</div>

		{#if isEditing}
			<!-- EDIT -->
			<div class="block">
				<h2><span>Modifier le profil</span></h2>
				<UserEditForm {user} onSave={handleUserSave} />
			</div>

			<!-- PASSWORD -->
			<div class="block">
				<h2><span>Changer le mot de passe</span></h2>
				<PasswordForm {user} />
			</div>

			<div class="actions">
				<button type="button" class="secondary-action" onclick={() => (isEditing = false)}>
					Retour
				</button>
			</div>
		{:else}
			<div class="actions">
				<a href="/create-lesson" class="primary-action">Créer un cours</a>
				<a href="/users/me/my-lessons" class="secondary-action">Mes cours</a>
				<button type="button" class="secondary-action" onclick={() => (isEditing = true)}>
					Modifier le profil
				</button>
			</div>
		{/if}
	</section>
{/if}

<style>
	.profile-page {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1.5rem 2rem 3rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #fbf8fa;
	}

	.block {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 1.5rem;
		padding: 1.5rem;
		border-radius: 1.75rem;
		background-color: #efefef;
	}

	.block h2 {
		margin: 0;
		color: #000000;
		font-size: 2rem;
		font-weight: 700;
		text-transform: uppercase;
	}

	.block h2 span {
		display: inline-block;
		padding: 0.1rem 0.35rem;
		border-radius: 0.4rem;
		background-color: #ffb724;
	}

	.actions {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		width: 100%;
	}

	.primary-action,
	.secondary-action {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.85rem 1.2rem;
		border: none;
		border-radius: 999px;
		font-size: 1rem;
		font-weight: 700;
		text-decoration: none;
		cursor: pointer;
		box-sizing: border-box;
	}

	.primary-action {
		background-color: #ffb724;
		color: #000000;
	}

	.secondary-action {
		background-color: #e4e4e4;
		color: #000000;
	}

	.status-message,
	.error-message {
		margin: 0;
		padding: 1rem;
		border-radius: 0.75rem;
		text-align: center;
		font-weight: 600;
		background-color: #efefef;
	}

	.error-message {
		background-color: #ffe7e7;
	}

	@media (max-width: 800px) {
		.profile-page {
			padding: 1rem 1rem 2rem;
		}

		.block {
			padding: 1.2rem;
			border-radius: 1.4rem;
		}

		.block h2 {
			font-size: 1.5rem;
		}
	}

	@media (max-width: 600px) {
		.profile-page {
			padding: 0 1rem 2rem;
		}

		.block {
			padding: 1rem;
			border-radius: 1.4rem;
		}

		.block h2 {
			font-size: 1.25rem;
			line-height: 1.1;
		}

		.actions {
			flex-direction: column;
			width: 100%;
		}

		.primary-action,
		.secondary-action {
			width: 100%;
		}
	}
</style>
