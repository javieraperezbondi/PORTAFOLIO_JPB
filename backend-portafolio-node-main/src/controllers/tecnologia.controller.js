import { Tecnologia } from "../models/index.js";

export const getTecnologias = async (req, res, next) => {
  try {
    const tecnologias = await Tecnologia.findAll();

    res.status(200).json({
      message: "Tecnologias obtenidas correctamente",
      data: tecnologias
    });
  } catch (error) {
    next(error);
  }
};

export const getTecnologiaById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const tecnologia = await Tecnologia.findByPk(id);

    if (!tecnologia) {
      return res.status(404).json({
        message: "Tecnologia no encontrada"
      });
    }

    res.status(200).json({
      message: "Tecnologia obtenida correctamente",
      data: tecnologia
    });
  } catch (error) {
    next(error);
  }
};
