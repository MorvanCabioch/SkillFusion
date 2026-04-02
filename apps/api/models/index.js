// On importe les modèles de table de la bdd
import { Lesson } from "./lesson.model.js";
import { User } from "./user.model.js";
import { Category } from "./category.model.js";
import { sequelize } from "./sequelize.client.js";

// On s'occupe de la liaison entre Cours et Catégories
Category.hasMany(Lesson, {
    as: "lessons",
    foreignKey: {
        name: "category_id",
        allowNull: false
    },
})
Lesson.belongsTo(Category, {
    as:"category",
    foreignKey: {
        name: "category_id",
    },  
});

// On s'occupe de la liaison entre Cours et Utilisateur
//  CREATE
User.hasMany(Lesson, {
    as:"createdLesson",
    foreignKey: {
        name: "creator_id",
        allowNull: false
    },
})
Lesson.belongsTo(User, {
    as:"creator",
    foreignKey: {
        name: "creator_id",
        allowNull: false
    },
})
// FOLLOW
// Card <--> Tag (Many-to-Many)
User.belongsToMany(Lesson, {
    as: "lessons",
    through: "user_has_lesson",
    foreignKey: {
        name: "user_id",
    },
});

Lesson.belongsToMany(User, {
    as: "users",
    through: "user_has_lesson",
    foreignKey: {
        name: "lesson_id",
    },
})

// Exporter nos modèles
export { Lesson, User, Category, sequelize };