<script>
    import { onMount } from "svelte";
    import { recipesState, baseUrlState } from "./state.svelte";
    import Filter from "../lib/components/Filter.svelte";
    import Card from "../lib/components/Card.svelte";
</script>

<!-- html -->
<!-- Header -->

<h2>Explorez nos Cours</h2>
<p>Des formations DIY pour tous niveaux et accessible à tout moment.</p>

<Filter />
<Card />


<!-- Footer -->

<style>


</style>