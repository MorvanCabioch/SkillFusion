<<<<<<< HEAD
=======
<svelte:head>
    <script src="https://player.vimeo.com/api/player.js"></script>
</svelte:head>

>>>>>>> main
<script>
    import { onMount } from "svelte";
    import Filter from "$lib/components/Filter.svelte";
    import Card from "$lib/components/Card.svelte";
    
    

</script>

<!-- html -->
<<<<<<< HEAD
<!-- Header -->

<h2>Explorez nos Cours</h2>
<p>Des formations DIY pour tous niveaux et accessible à tout moment.</p>

<section>
    <Filter />
</section>


<section>
    <Card />
</section>


<!-- Footer -->

<style>


=======

<div style="padding:177.78% 0 0 0;position:relative;">
<iframe title="vimeo-player" src="https://player.vimeo.com/video/1176916731?h=2a48582910" width="640" height="360" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"   allowfullscreen></iframe>
</div>

<div class="lesson-page">
    <div class="page-header">
        <h2 class="page-title">Explorez nos <strong>Cours</strong></h2>
        <p class="page-description">Des formations DIY pour tous niveaux et accessible à tout moment.</p>
    </div>
    <div class="main">
        <section class="filter">
            <Filter />
        </section>


        <section class="lessons">
            <Card />
        </section>
    </div>
</div>


<style>

        .lesson-page{
            font-family: Helvetica, Arial, sans-serif;
            display: flex;
            flex-direction: column;
            margin-bottom: 3rem;
        }

        .page-header{
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0 0 2rem 10rem;
            .page-title{
                text-transform: uppercase;
                margin:0;
                strong{
                    background-color: var(--color-primary);
                }
            }
        }

        .main{
            display: flex;
            flex-direction: row;
            gap: 1rem;
        }

        .lessons{
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 1rem;
            margin-left: 15rem;
        }

        .filter{
            position: fixed;
            top: 10rem;
        }
>>>>>>> main
</style>