import {Lesson, User, Category, ForumPost, ForumComment, sequelize } from "../models/index.js"

seedDatabase();

async function seedDatabase () {
    
    // Création des catégories
    console.log("Creation des Catégories")
    const category1= await Category.create({name:"Menuiserie"})
    const category2= await Category.create({name:"Plomberie"})
    const category3= await Category.create({name:"Jardinage"})
    const category4= await Category.create({name:"Peinture"})
    const category5= await Category.create({name:"Décoration"})
    const category6= await Category.create({name:"Mécanique"})

    // Creation des User
    console.log("Création des users")
    const user1 = await User.create(
        {username:"user1",
        mail:"user1@test.com",
        password:"1234",
        image: "#",
        role:"user"}
    );
    const user2 = await User.create(
        {username:"user2",
        mail:"user2@test.com",
        password:"12345",
        image: "#",
        role:"proffessor"}
    );

    // Creation des lessons
    console.log("Création des lessons");
    await Lesson.bulkCreate([
        {title:"Planter un clou",
        image:"#",
        description:"Prenez un marteau, un clou, tapez sur le clous avec le marteau",
        difficulty:"1",
        video_link:"https://vimeo.com/1176916731",
        creator_id:user1.id,
        category_id: category1.id},
        {title:"Caresser un pinceau",
        image:"#",
        description:"Toucher le pinceau pour savoir si il est plutôt doux ou plutôt rèche",
        difficulty:"1",
        video_link:"https://vimeo.com/1177333672",
        creator_id: user2.id,
        category_id: category2.id}
    ]);

    // Creation des ForumPost
    console.log("Création des ForumPost")
    const ForumPost1 = await ForumPost.create({
        message: "Quelqu'un a un tuto pour planter des clous ?",
        user_id: user2.id
    })
    const ForumPost2 = await ForumPost.create({
        message: "Quelqu'un a un tuto pour boucher un évier ?",
        user_id: user1.id
    })


    // Création des ForumComment
    console.log("Création des ForumComment")

    const ForumComment1= await ForumComment.create({
        message: "Va sur la page de menuiserie, il y a un tuto pour planter un clou",
        user_id: user1.id,
        post_id: ForumPost1.id
    })
    const ForumComment2= await ForumComment.create({
        message: "Boucher un évier ? Mais pourquoi tu voudrais boucher un évier ?",
        user_id: user2.id,
        post_id: ForumPost2.id
    })
    await sequelize.close();
}

