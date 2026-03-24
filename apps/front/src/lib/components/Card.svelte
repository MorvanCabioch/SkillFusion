<script>
    import { onMount } from "svelte";

    let { courses = [
        { title: "Charpenterie", img: "#" },
        { title: "Plomberie", img: "#" }
    ] } = $props();
</script>

    {#each courses as course (course)}
        <article class="card-container">
            <img class="card-img" src=# alt={course.title}/>
            <h3 class="card-title">{course.title}</h3>
            <button class="card-btn">Voir le cours</button>
        </article>
    {/each}

<style>
    @import "../../styles/variables.css";
</style>