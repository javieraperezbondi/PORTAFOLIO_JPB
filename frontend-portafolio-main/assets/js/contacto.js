/**
 * Gestión del formulario de contacto
 * Consume POST /mensajes
 */

import API_BASE_URL from "./api.js";

/**
 * Maneja el envío del formulario de contacto
 * @param {Event} event - Evento del formulario
 */
async function manejarSubmitContacto(event) {
  event.preventDefault();

  const form = document.getElementById("contacto-form");
  const statusContainer = document.getElementById("contacto-status");

  if (!form) {
    console.error("Formulario de contacto no encontrado");
    return;
  }

  // Obtener datos del formulario
  const nombre = form.querySelector("[name='nombre']").value.trim();
  const email = form.querySelector("[name='email']").value.trim();
  const asunto = form.querySelector("[name='asunto']").value.trim();
  const mensaje = form.querySelector("[name='mensaje']").value.trim();

  // Validación básica
  if (!nombre || !email || !asunto || !mensaje) {
    if (statusContainer) {
      statusContainer.innerHTML =
        '<div class="alert alert-warning">Todos los campos son obligatorios.</div>';
    }
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/mensajes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre,
        email,
        asunto,
        mensaje,
      }),
    });

    const resultado = await response.json();

    if (response.ok) {
      // Éxito
      if (statusContainer) {
        statusContainer.innerHTML =
          '<div class="alert alert-success">¡Mensaje enviado correctamente! Pronto nos pondremos en contacto.</div>';
      }
      form.reset();
    } else {
      // Error del backend
      if (statusContainer) {
        statusContainer.innerHTML =
          `<div class="alert alert-danger">${resultado.message || "Hubo un error al enviar el mensaje."}</div>`;
      }
    }
  } catch (error) {
    console.error("Error al enviar mensaje:", error);
    if (statusContainer) {
      statusContainer.innerHTML =
        '<div class="alert alert-danger">No se pudo enviar el mensaje. Intenta nuevamente.</div>';
    }
  }
}

// Configura el manejador del formulario cuando la página está lista
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contacto-form");
  if (form) {
    form.addEventListener("submit", manejarSubmitContacto);
  }
});
