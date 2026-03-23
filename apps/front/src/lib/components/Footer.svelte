<script>
//Import de l'image depuis le dossier assets
	import logo from '$lib/assets/favicon.svg';
</script>

<footer>

    <!-- logo -->
    <div>
        <a href="/">
            <img src={logo} alt="Logo SkillFusion" />
            <span>SkillFusion</span>
        </a>
    </div>

    <!-- colonne Aide -->
    <section>
        <h3>Aide</h3>
        <nav>
			<ul>
				<li><a href="/contact">Nous contacter</a></li>
				<li><a href="/plan-du-site">Plan du site</a></li>
			</ul>
		</nav>
    </section>

    <!-- colonne explorer -->
    <section>
		<h3>Explorer</h3>
		<nav>
			<a href="/">Accueil</a>
			<a href="/parcourir">Parcourir</a>
			<a href="/cours">Mes cours</a>
			<a href="/forum">Forum</a>
		</nav>
	</section>

    <!-- colonne mention légales -->
    <section>
		<h3>Mentions légales</h3>
		<nav>
			<a href="/a-propos">A propos</a>
			<a href="/confidentialite">Confidentialité</a>
			<a href="/conditions">Conditions Générales</a>
		</nav>
	</section>
</footer>
<footer>
    <p>&copy; 2023 SkillFusion. Tous droits réservés.</p>
</footer>