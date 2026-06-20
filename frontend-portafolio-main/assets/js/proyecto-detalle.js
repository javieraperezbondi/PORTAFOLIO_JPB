/**
 * Gestión de proyectos
 * Consume GET /proyectos
 */

import API_BASE_URL from "./api.js";

/**
 * Carga la lista de proyectos desde la API
 */
async function cargarProyectos() {
  try {
    const response = await fetch(`${API_BASE_URL}/proyectos`);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();
    const proyectos = resultado.data || [];

    renderizarProyectos(proyectos);
  } catch (error) {
    console.error("Error al cargar proyectos:", error);
    mostrarError("No se pudieron cargar los proyectos. Intenta nuevamente.");
  }
}

/**
 * Renderiza los proyectos en el contenedor
 * @param {Array} proyectos - Lista de proyectos
 */
function renderizarProyectos(proyectos) {
  const container = document.getElementById("proyectos-container");

  if (!container) {
    console.warn("Contenedor 'proyectos-container' no encontrado");
    return;
  }

  if (proyectos.length === 0) {
    container.innerHTML = "<p class='text-center'>No hay proyectos disponibles.</p>";
    return;
  }

  container.innerHTML = proyectos
    .map(
      (proyecto) => `
    <div class="col-md-4 mb-4">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">${proyecto.titulo || "Sin título"}</h5>
          <p class="card-text">${proyecto.descripcion || "Sin descripción"}</p>
          <a href="proyecto-detalle.html?id=${proyecto.id}" class="btn btn-primary">Ver detalle</a>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

/**
 * Muestra un mensaje de error
 * @param {string} mensaje - Mensaje a mostrar
 */
function mostrarError(mensaje) {
  const container = document.getElementById("proyectos-container");

  if (container) {
    container.innerHTML = `<div class="alert alert-danger">${mensaje}</div>`;
  }
}

// Carga los proyectos cuando la página está lista
document.addEventListener("DOMContentLoaded", cargarProyectos);
