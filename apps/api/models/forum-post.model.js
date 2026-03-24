// on importes les composants nécessaire pour la table
import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class ForumPost extends Model {}

ForumPost.init({
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false,
    unique: true,
  },
}, {
  sequelize,
  tableName: "forum_post",
});