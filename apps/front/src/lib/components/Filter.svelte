<script>
    import { onMount } from "svelte";

    let { categories = [
        { name: "Menuiserie"},
        { name: "Plomberie"},
        { name: "Jardinage"},
        { name: "Peinture"},
        { name: "Décoration"},
    ],
        levels = [
        { name: "Débutant"},
        { name: "Intermédiaire"},
        { name: "Avancé"},
    ] } = $props();

</script>

<!-- html -->

<section class="filter-zone">

    <h3 class="title">Catégories</h3>
    <form class="filter-form">
        <div class="filter-type">
            {#each categories as category (category)}
                <input id='id-{category.name}' type="radio" name="category" value='{category.name}'>
                <label for='id-{category.name}'>
                    {category.name}
                </label>
            {/each}
        </div>
        
        <h3 class="title">Niveaux</h3>
        <div class="filter-type">
            
            {#each levels as level (level)}
                <input id='id-{level.name}' type="checkbox" name="level" value='{level.name}'>
                <label for='id-{level.name}'>
                    {level.name}
                </label>
            {/each}
        </div>
        <button type="submit">Envoyer</button>
    </form>
</section>

<style>
    @import "../../styles/variables.css";
    @media screen and (min-width: 850px){
        .filter-zone{
            display: flex;
            flex-direction: column;
            background-color: var(--color-light);
            width: 20dvh;
            padding:1rem;
            border-radius: 0.5rem;
        }

        .filter-form{
            display: flex;
            flex-direction: column;
        }
        
        .filter-type{
            display: flex;
            flex-direction: column;
        }

        .title{
            margin:0;
            background-color: var(--color-primary);
            padding: 0 0.3rem;
            border-radius: 0.5rem;
        }

        button{
            background-color: var(--color-primary);
            border: none;
            font-weight: bold;
            border-radius: 0.5rem;
            font-size: 1rem;
            cursor: pointer
        }

        /* Fait disparaitre select d'input (cercle et carré) */
        input{
            position: absolute;
            opacity: 0;
            width: 0;
            height: 0;
            outline:none;
        }

        label{
            cursor: pointer;
        }

        input[id^="id-"]:checked+ label{
            font-weight: 700;
        }
    }




</style>