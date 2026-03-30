<script>
	let { user } = $props();
</script>

<section class="user-card">
	<h1>Profil utilisateur</h1>

	{#if user.image && user.image !== '#'}
		<img
			src={user.image}
			alt={`Photo de profil de ${user.username}`}
		/>
	{:else}
		<div class="placeholder">👤</div>
	{/if}

	<h2>{user.username}</h2>

	{#if user.mail}
		<p>{user.mail}</p>
	{/if}
</section>

<style>
	.user-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;

		padding: 2rem;
		margin: 2rem auto;
		max-width: 400px;

		border-radius: 12px;
		background: #1e1e1e;
		color: white;
	}

	img {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		object-fit: cover;
	}

	.placeholder {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		background: #333;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 2rem;
	}
</style>