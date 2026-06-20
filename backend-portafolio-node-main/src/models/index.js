import Usuario from "./Usuario.js";
import Proyecto from "./Proyecto.js";
import Tecnologia from "./Tecnologia.js";
import Experiencia from "./Experiencia.js";
import Mensaje from "./Mensaje.js";

// Relaciones: Usuario - Proyecto
Usuario.hasMany(Proyecto, {
  foreignKey: "usuario_id",
  as: "proyectos",
});

Proyecto.belongsTo(Usuario, {
  foreignKey: "usuario_id",
  as: "usuario",
});

// Relaciones: Proyecto - Tecnologia (Many to Many)
Proyecto.belongsToMany(Tecnologia, {
  through: "proyecto_tecnologia",
  foreignKey: "proyecto_id",
  otherKey: "tecnologia_id",
  as: "tecnologias",
  timestamps: false,
});

Tecnologia.belongsToMany(Proyecto, {
  through: "proyecto_tecnologia",
  foreignKey: "tecnologia_id",
  otherKey: "proyecto_id",
  as: "proyectos",
  timestamps: false,
});

export { Usuario, Proyecto, Tecnologia, Experiencia, Mensaje };
