// on importes les composants nécessaire pour la table
import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Category extends Model {}

Category.init({
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, 
{
    sequelize,
    tableName: "category"
});