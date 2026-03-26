<script>
//le composant reçoit un seul cours
let { lesson } =$props();

</script>

<article class="card-container">
    <div class="card-img-placeholder">
        <span>Image</span>
    </div>

<div class="card-heading">
	<p class="card-category">{lesson.category?.name}</p>
	<h3 class="card-title">{lesson.title}</h3>
</div>

    <p class="card-description">
        {lesson.description}
    </p>

    <p class="card-difficulty">
        Niveau : {lesson.difficulty}
    </p>
    <a class="card-btn" href={`/lessons/${lesson.id}`}>Voir le cours</a>
</article>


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
        gap: 1rem;
        text-align:center;
    }

    .card-img-placeholder {
        width: 100%;
        height: 10rem;
        background-color: #d9d9d9;
        border-radius: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
    }

    .card-heading {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.35rem;
}

.card-category {
	margin: 0;
	padding: 0.25rem 0.8rem;
	border-radius: 999px;
	background-color: var(--color-primary);
	font-weight: 700;
	font-size: 0.95rem;
	line-height: 1;
}

.card-title {
	margin: 0;
	font-size: 1.5rem;
	font-weight: 700;
	line-height: 1.2;
	text-align: center;
}

    .card-description {
        margin: 0;
        font-size: 0.95rem;
        line-height: 1.4;
    }

    .card-difficulty {
        margin: 0;
        font-weight: bold;
    }

    .card-btn{
        background-color: var(--color-primary);
        padding: 0.5rem 3rem;
        border: none;
        font-weight: bold;
        border-radius: 0.5rem;
        font-size: 1rem;
        cursor: pointer;
        text-decoration: none;
        color: black;
    }

</style>

<!-- <img class="card-img" src={lesson.image} alt={lesson.title} /> .card-img {
	width: 100%;
	height: 10rem;
	object-fit: cover;
	border-radius: 1rem;
} -->