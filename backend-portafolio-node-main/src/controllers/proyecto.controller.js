import { Proyecto, Tecnologia, Usuario } from "../models/index.js";

export const getProyectos = async (req, res, next) => {
  try {
    const proyectos = await Proyecto.findAll({
      include: [
        {
          model: Tecnologia,
          as: "tecnologias",
          through: { attributes: [] }
        },
        {
          model: Usuario,
          as: "usuario",
          attributes: ["id", "nombre", "email"]
        }
      ]
    });

    res.status(200).json({
      message: "Proyectos obtenidos correctamente",
      data: proyectos
    });
  } catch (error) {
    next(error);
  }
};

export const getProyectoById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const proyecto = await Proyecto.findByPk(id, {
      include: [
        {
          model: Tecnologia,
          as: "tecnologias",
          through: { attributes: [] }
        },
        {
          model: Usuario,
          as: "usuario",
          attributes: ["id", "nombre", "email"]
        }
      ]
    });

    if (!proyecto) {
      return res.status(404).json({
        message: "Proyecto no encontrado"
      });
    }

    res.status(200).json({
      message: "Proyecto obtenido correctamente",
      data: proyecto
    });
  } catch (error) {
    next(error);
  }
};
