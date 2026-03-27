<script>
    import { onMount, onDestroy } from 'svelte';
    import Player from '@vimeo/player';

    const props = $props();
    const id = props.id;          // ID Vimeo de la vidéo

    let player;
    let container;


    //Option du lecteur, la liste complète peut être trouvé ici https://developer.vimeo.com/player/sdk/embed
    onMount(() => {
        const vimeoOptions = { 
            id,    
            background: false,
            muted: false,
            autoplay: false,
            // controls:false,
            
// Avec le type de compte que nous avons (gratuit), nous ne pouvons pas limiter le partage de la vidéo sans retirer complètement tout les contrôles de la vidéo (bouton play, reglage du son...). Avec un compte payant, il est possible choisir quel type d'interaction le user peut avoir (partager ou non, voir le profil, ou non...)
        };
        player = new Player(container, vimeoOptions);

    });

    onDestroy(() => {
        if (player) player.destroy();
    });
</script>

<div class="video" bind:this={container}></div>

<!-- Intégrer le code suivant dans la pplage ou le lecteur sera affiché :  -->
<!-- 
<script>
    import VimeoPlayer from './VimeoPlayer.svelte';
</script>

<VimeoPlayer id={1176916731} /> -->


<style>
.video {
		width: 100%;
		height: 100%;
}

.video :global(iframe) {
		width: 100%;
		height: 100%;
		display: block;
		border: 0;
}
</style>