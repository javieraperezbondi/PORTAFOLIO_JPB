const API_BASE_URL = "http://localhost:3000";

const container = document.getElementById("proyectos-container");

async function cargarProyectos() {
  try {
    const response = await fetch(`${API_BASE_URL}/proyectos`);
   
   
    const resultado = await response.json();
    const proyectos = resultado.data;
    
    container.innerHTML = "";

    proyectos.forEach((proyecto) => {
      container.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <h5>${proyecto.titulo}</h5>
              <p>${proyecto.descripcion}</p>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.error(error);
  }
}

cargarProyectos();