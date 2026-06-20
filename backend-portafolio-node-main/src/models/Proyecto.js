import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Proyecto = sequelize.define(
  "Proyecto",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    imagen: {
      type: DataTypes.STRING(255),
    },
    github_url: {
      type: DataTypes.STRING(255),
    },
    demo_url: {
      type: DataTypes.STRING(255),
    },
    destacado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "proyectos",
    timestamps: false,
  }
);

export default Proyecto;
