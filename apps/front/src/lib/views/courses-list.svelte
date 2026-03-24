<script>
    import { onMount } from "svelte";
    import Filter from "../components/Filter.svelte";
    import Card from "../components/Card.svelte";
    
    
    let courses = [
    { title:"Charpenterie", img:"/img/1.jpg" },
    { title:"Plomberie", img:"/img/2.jpg" }
    ];
</script>

<!-- html -->
<!-- Header -->

<h2>Explorez nos Cours</h2>
<p>Des formations DIY pour tous niveaux et accessible à tout moment.</p>
<Filter />
<section class="card-container">

    <form>
        <h3>Catégorie</h3>
        <label>
            <input type="radio" name="category" value="carpentery">
            Charpenterie
        </label>
        <label>
            <input type="radio" name="category" value="plumbing">
            Plomberie
        </label>
        <h3>Niveau</h3>
        <label>
            <input type="checkbox" name="level" value="begginer">
            Débutant
        </label>
        <label>
            <input type="checkbox" name="level" value="average">
            Intermédiaire
        </label>
        <button type="submit">Envoyer</button>
    </form>
</section>

<section>
    {#each courses as course}
        <Card {course} />
    {/each}
</section>


<!-- Footer -->

<style>


</style>