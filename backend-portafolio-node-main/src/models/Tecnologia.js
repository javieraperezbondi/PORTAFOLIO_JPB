import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Tecnologia = sequelize.define(
  "Tecnologia",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    icono: {
      type: DataTypes.STRING(100),
    },
  },
  {
    tableName: "tecnologias",
    timestamps: false,
  }
);

export default Tecnologia;
