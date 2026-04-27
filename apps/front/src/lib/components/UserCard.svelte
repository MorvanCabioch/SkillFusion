<script>
	let { user } = $props();
	let imageError = $state(false);
</script>

<section class="user-card">

	{#if user.image && user.image !== '#' && !imageError}
		<div class="image-wrapper">
			<img
				src={user.image}
				alt={`Photo de profil de ${user.username}`}
				onerror={(e) => {
					e.target.style.display = 'none';
				}}
			/>
		</div>
	{:else}
		<div class="placeholder">🛠️</div>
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
		text-align: center;
		font-family: Helvetica, Arial, sans-serif;
	}

	.user-card img {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		object-fit: cover;
		background-color: #d9d9d9;
	}

	.placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 120px;
		height: 120px;
		border-radius: 50%;
		background-color: #d9d9d9;
		font-size: 2rem;
	}

	.user-card h1,
	.user-card h2,
	.user-card p {
		margin: 0;
		color: #000000;
	}

	.user-card h2 {
		font-size: 1.5rem;
		font-weight: 700;
	}

	.user-card p {
		font-size: 1rem;
	}

	.image-wrapper {
	width: 120px;
	height: 120px;
	border-radius: 50%;
	overflow: hidden;
	background-color: #d9d9d9;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>
