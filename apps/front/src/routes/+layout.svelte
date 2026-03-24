<script>
	import favicon from '$lib/assets/logo.svg';

	// import des composants
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import favicon from '$lib/assets/favicon.svg';
    import Card from '$lib/components/Card.svelte';
    import Filter from '$lib/components/Filter.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Header visible sur toute les pages -->
<Header />

<main>

<!-- Affichage du contenu de chaque page -->

{@render children()}
</main>

<!-- Footer visible sur toute les pages -->
<Footer />