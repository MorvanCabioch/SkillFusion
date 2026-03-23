<script>
    import { onMount } from "svelte";
    import Markdown from "svelte-exmarkdown";
</script>

<!-- html -->

<article class="card-container">
    <form>
        <label>
            <input type="radio" name="category" value="charpenterie">
            Charpenterie
        </label>
        <label>
            <input type="radio" name="category" value="plomberie">
            Plomberie
        </label>
    </form>
</article>

<style>
    @import "../../styles/variables.css";
</style>