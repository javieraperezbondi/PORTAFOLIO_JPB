/**
 * Gestión del formulario de login
 * Preparado para conectar con POST /auth/login más adelante
 */

import API_BASE_URL from "./api.js";

/**
 * Muestra un mensaje de estado en el contenedor de login
 * @param {string} message
 * @param {string} type
 */
function mostrarEstado(message, type) {
  const statusContainer = document.getElementById("login-status");
  if (!statusContainer) return;

  statusContainer.innerHTML = `
    <div class="alert alert-${type}" role="alert">
      ${message}
    </div>
  `;
}

/**
 * Maneja el envío del formulario de login
 * @param {Event} event - Evento del formulario
 */
async function manejarSubmitLogin(event) {
  event.preventDefault();

  const form = document.getElementById("login-form");
  const statusContainer = document.getElementById("login-status");

  if (!form || !statusContainer) {
    console.error("Formulario de login o contenedor de estado no encontrado");
    return;
  }

  const email = form.querySelector("[name='email']").value.trim();
  const password = form.querySelector("[name='password']").value.trim();

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const resultado = await response.json();

    if (!response.ok) {
      const mensajeError =
        resultado?.message || "Error en el inicio de sesión.";
      mostrarEstado(mensajeError, "danger");
      return;
    }

    if (!resultado?.token || !resultado?.usuario) {
      mostrarEstado("Respuesta inválida del servidor.", "danger");
      return;
    }

    localStorage.setItem("token", resultado.token);
    localStorage.setItem("usuario", JSON.stringify(resultado.usuario));

    mostrarEstado("Login exitoso. Redirigiendo...", "success");

    setTimeout(() => {
      window.location.href = "admin.html";
    }, 800);
  } catch (error) {
    mostrarEstado("Error de conexión con el servidor.", "danger");
  }
}

// Configura el manejador del formulario cuando la página está lista
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", manejarSubmitLogin);
  }
});
