// On importe les modèles de table de la bdd
import { Lesson } from "./lesson.model.js";
import { User } from "./user.model.js";
import { category } from "./category.model.js";
import { ForumPost } from "./forum-post.model.js";
import { ForumComment } from "./forum-comment.model.js";
import { sequelize } from "./sequelize.client.js";


Category.hasMany(Lesson, {
    as: "categories", 
      name: "category_id",
      allowNull: false,
    },
  });

Lesson.hasOne(Category, {
    as:"lessons",
    foreignKey: {
        name: "lesson_id",
    },  
});
