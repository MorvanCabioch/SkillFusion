<script>
    import { onMount } from "svelte";
    let creatorName = $state("Fabrice")
    let creatorAvatar =$state()
    let videoTitle = $state("REALISER UN BUREAU EN BOIS")
    let videoThumbnail = $state()
    let videoDescription = $state("Merci d'avoir regardé la vidéo hesite pas a laisser un commentaire si besoin d'aide, Récapitulatif des Matériaux, Bois Vis scie a bois perceuse")
</script>
<!-- Titre et info de vidéos -->
<section class="video-infos">
    <div class="user-info">
        <img src="" alt="Photo de profil">
        <p>{creatorName}</p>
        <img src="" alt="badge validé">
    </div>
    <div class="video-title">
        <h1>{videoTitle}</h1>
    </div>
</section>
<!-- Vidéo -->
<section class="video-player">
    <img src={videoThumbnail} alt="Miniature vidéo">
</section>
<section class="description">
<p>{videoDescription}</p>
</section>

<style>
.video-infos {
    
}
</style>