<script>
    // Appel API pour récupérer les infos d'un cours
    let userEmail = $state();
    let userPassword = $state();
    let userPasswordConfirm = $state();
    let userName= $state();
    // try{
    //         const response = await fetch(`http://localhost:3000/lessons/${id}`)
    //     if(!response.ok){
    //         throw new Error(`Erreur HTTP: ${response.status} `);
    //     }
    //     const data = await response.json();
</script>

<section class="register_page">
	<header class="hero">
		<h1><span>INSCRIVEZ VOUS</span></h1>
	</header>
	<main>
		<form use:form on:submit={handleSubmit}>
        	<input
				type="name"
				name="username"
				bind:value={userName}
				placeholder="Pseudonyme"
				use:validators={[required]}
			/>
			<input
				type="email"
				name="email"
				bind:value={userEmail}
				placeholder="Email"
				use:validators={[required, email]}
			/>
			<input
				type="password"
				name="password"
				bind:value={userPassword}
				placeholder="Mot de passe"
				use:validators={[required]}
			/>
            <input
				type="password"
				name="password-confirm"
				bind:value={userPasswordConfirm}
				placeholder="Confirmer mot de passe"
				use:validators={[required]}
			/>
			<button class="submit" type="submit">S'inscrire</button>
		</form>
	</main>
</section>

<style>
	.register_page {
		max-width: 1000px;
		margin: 0 auto;
		padding: 1rem 2rem 4rem;
		font-family: Helvetica, Arial, sans-serif;
		background-color: #ffffff;
        display: flex;
        flex-direction: column;
        align-items: center;

	}

    /* =========================
	HERO
========================= */

	.hero {
		margin-bottom: 2.5rem;
		text-align: center;
	}

	.hero h1 {
		margin: 0 0 1rem;
		color: #000000;
		font-size: 4rem;
		font-weight: 700;
		line-height: 1.05;
	}

	.hero span {
		display: inline-block;
		padding: 0.1rem 0.35rem;
		border-radius: 0.4rem;
		background-color: #ffb724;
	}

    form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 30px;
        
    }
    input {
        width: 500px;
        height: 40px;
        border-radius: 10px;
        border: 1px solid #e2e2e2;
        font: 1rem;
        padding-left: 1rem;
    }
    input::placeholder {
    color: gray;
    font-size: 14px;
    padding-left: 1rem;
    opacity: 40%;
  }
    .submit {
        background-color: #ffb724;
        border: 1px solid #e2e2e2;
        width: 30vh;
        height: 8vh;
        border-radius: 10px;
        font-size: 1rem;
    }
    
        .submit:hover {
            cursor: pointer;
            text-decoration: underline;
            }
    .forgot_password {
        font-size: 1rem;
        text-align: center;
    }
    .forgot_password:hover {
            cursor: pointer;
            text-decoration: underline;
            }

/* Responsive */
/* mobile */
@media (max-width: 767px) {
    .form {
        width: 80vh;
    }
    input {
        width: 100%;
        height: 40px;
    }
	.video-infos{
		display: flex;
		flex-direction: column;
		align-items: center;
	}
    .hero h1{
        font-size: 3rem;
    }
}
</style>
