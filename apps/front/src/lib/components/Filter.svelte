<script>
    import { onMount } from "svelte";
    import Markdown from "svelte-exmarkdown";
</script>

<!-- html -->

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

<style>
    @import "../../styles/variables.css";
</style>