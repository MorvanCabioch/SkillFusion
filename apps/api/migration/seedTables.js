import {Lesson, User, Category, ForumPost, ForumComment, sequelize } from "../models/index.js";
import argon2 from 'argon2';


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
        password: await argon2.hash("user1"),
        image: "#"
    }
    );
    const user2 = await User.create(
        {username:"user2",
        mail:"user2@test.com",
        password:await argon2.hash("user2"),
        image: "#"
    }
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
    ])

    await sequelize.close();
}

