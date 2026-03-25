// on réalise nos imports pour initatiler pour notre Sequelize
import "dotenv/config"
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
    process.env.DB_NAME,      // database
    process.env.USER,        // username
    process.env.PASWWORD,       // password
    {
    host: process.env.HOST, 
    dialect: 'postgres',        
    },
    {
        dialect: 'postgres', // IMPORTANT → on utilise PostgreSQL
        logging: false, // ne pas afficher les requete sql en console
    }
);

await sequelize.authenticate();
