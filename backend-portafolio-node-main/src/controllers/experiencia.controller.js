import { Experiencia } from "../models/index.js";

export const getExperiencias = async (req, res, next) => {
  try {
    const experiencias = await Experiencia.findAll();

    res.status(200).json({
      message: "Experiencias obtenidas correctamente",
      data: experiencias
    });
  } catch (error) {
    next(error);
  }
};

export const getExperienciaById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const experiencia = await Experiencia.findByPk(id);

    if (!experiencia) {
      return res.status(404).json({
        message: "Experiencia no encontrada"
      });
    }

    res.status(200).json({
      message: "Experiencia obtenida correctamente",
      data: experiencia
    });
  } catch (error) {
    next(error);
  }
};
