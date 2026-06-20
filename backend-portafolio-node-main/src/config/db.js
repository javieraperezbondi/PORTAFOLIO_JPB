import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const isDevelopment = process.env.NODE_ENV === "development";

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",

    // En desarrollo mostramos SQL, en producción lo ocultamos
    logging: isDevelopment,
  }
);

export default sequelize;
