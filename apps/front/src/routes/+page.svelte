<script>
    //Liste temporaire le temps d'avoir le back juste pour voir affichage
    const categories = [
		'Électricité',
		'Menuiserie',
		'Décoration',
		'Jardinage',
		'Plomberie',
		'Mécanique',
		'Carrelage',
		'Nettoyage'
	];
</script>

<section>
    <header>
        <h1>LANCEZ VOUS DANS LE <span>BRICOLAGE</span></h1>
        <p>Des formations DIY en ligne pour apprendre, pratiquer et progresser à votre rythme.</p>
    </header>

    <!-- Grille en Bento pour les sections principales -->
    <section class="bento-grid">
        
        <div class="card logo">
            <p>SkillFusion</p>
        </div>
        <div class="card course">
            <p>Voir le cours</p>
        </div>
        <div class="card bricolage">
            <h2>Bricolage</h2>
        </div>
        <div class="card image">
            <p>Image</p>
        </div>
        <div class="card debutant">
            <h2>Débutant</h2>
        </div>
        <div class="card explore">
            <h2>EXPLOREZ LES COURS</h2>
        </div>
        <div class="card forum">
            <h2>Forum</h2>
        </div>

    </section>
    <!-- Liste des catégories -->
    <section class="categories">
        <ul>
            {#each categories as category (category)}
                <li>
                    <a href="/cours">{category}</a>
                </li>
            {/each}
        </ul>
    </section>
</section>



<style>
/* CSS pour la mise en page et le style de la page d'accueil */

    /*grille en Bento*/
    .bento-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
    }

    /* Style pour les cartes de la grille */
    .card {
        padding: 20px;
        border: 1px solid black;
    }

    /*blocs larges*/
    .course {
        grid-column: span 2;
    }
    .explore {
        grid-column: span 2;
    }
</style>
