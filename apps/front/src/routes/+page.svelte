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

    // BENTO GRID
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
    // Liste des catégories
    <section class="categories">
        <ul>
            {#each categories as category}
                <li>
                    <a href="/cours">{category}</a>
            {/each}
        </ul>
    </section>
</section>