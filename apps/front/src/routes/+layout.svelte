<script>
	import favicon from '$lib/assets/favicon.svg';
    import Card from '$lib/components/Card.svelte';
    import Filter from '$lib/components/Filter.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
