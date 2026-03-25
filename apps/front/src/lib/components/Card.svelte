<script>
    import { onMount } from "svelte";

    let { courses = [
        { category: "Menuiserie", title: "Fabrique ta table",img: "#" },
        { category: "Plomberie", title: "Réparer une fuite", img: "#" },
        { category: "Plomberie", title: "Réparer une fuite", img: "#" },
        { category: "Plomberie", title: "Réparer une fuite", img: "#" },
        { category: "Plomberie", title: "Réparer une fuite", img: "#" }
    ] } = $props();
</script>

    {#each courses as course (course)}
        <article class="card-container">
            <img class="card-img" src=# alt={course.title}/>
            <h3 class="card-name">{course.category} : <span>{course.title}</span></h3>
            <button class="card-btn">Voir le cours</button>
        </article>
    {/each}

<style>
    @import "../../styles/variables.css";

    .card-container{
        background-color: var(--color-light);
        display: flex;
        flex-direction: column;
        align-items: center;
        border-radius: 1.75rem;
        padding: 1rem;
        box-sizing: border-box;
        width: 30dvw;
        min-width: 15rem;
        max-width: 20rem;
    }
    .card-btn{
        background-color: var(--color-primary);
        padding: 0.5rem 3rem;
        border: none;
        font-weight: bold;
        border-radius: 0.5rem;
        font-size: 1rem;
        cursor: pointer;
    }

    .card-name{
        display: flex;
        flex-direction: column;
            span{
                font-weight: 400;
            }
    }


</style>