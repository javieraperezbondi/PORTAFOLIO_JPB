import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Experiencia = sequelize.define(
  "Experiencia",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    empresa: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    cargo: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
    },
    fecha_inicio: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    fecha_fin: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "experiencias",
    timestamps: false,
  }
);

export default Experiencia;
