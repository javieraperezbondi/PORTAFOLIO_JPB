import { Mensaje } from "../models/index.js";

export const getMensajes = async (req, res, next) => {
  try {
    const mensajes = await Mensaje.findAll();

    res.status(200).json({
      message: "Mensajes obtenidos correctamente",
      data: mensajes
    });
  } catch (error) {
    next(error);
  }
};

export const getMensajeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mensaje = await Mensaje.findByPk(id);

    if (!mensaje) {
      return res.status(404).json({
        message: "Mensaje no encontrado"
      });
    }

    res.status(200).json({
      message: "Mensaje obtenido correctamente",
      data: mensaje
    });
  } catch (error) {
    next(error);
  }
};

export const createMensaje = async (req, res, next) => {
  try {
    const { nombre, email, asunto, mensaje } = req.body;

    if (!nombre || !email || !asunto || !mensaje) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios"
      });
    }

    const nuevoMensaje = await Mensaje.create({
      nombre,
      email,
      asunto,
      mensaje
    });

    res.status(201).json({
      message: "Mensaje enviado correctamente",
      data: nuevoMensaje
    });
  } catch (error) {
    next(error);
  }
};
