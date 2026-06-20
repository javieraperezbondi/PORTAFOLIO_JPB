
# FRONTEND PORTAFOLIO - Documentación

Este es el frontend de un portafolio profesional Full Stack desarrollado con HTML5, Bootstrap 5.3 y JavaScript modular.

## Objetivo

Crear una plataforma web donde visitantes puedan:

- Ver información general del desarrollador
- Explorar proyectos publicados
- Ver detalles de cada proyecto
- Consultar experiencia y formación
- Enviar mensajes de contacto

Más adelante, un administrador podrá gestionar el contenido a través de un panel privado.

## Estructura de Carpetas

```
FRONTEND-PORTAFOLIO/
├── index.html
├── proyectos.html
├── proyecto-detalle.html
├── contacto.html
├── login.html
├── admin.html
├── readme.md
└── assets/
    ├── css/
    │   └── style.css
    ├── img/
    │   └── placeholder.png
    └── js/
        ├── main.js
        ├── api.js
        ├── proyectos.js
        ├── proyecto-detalle.js
        ├── contacto.js
        ├── login.js
        └── admin.js
```

## Páginas Públicas

### `index.html` - Inicio

Página principal que contiene:

- **Hero Section:** Presentación principal con botones de llamada a la acción
- **Sobre mí:** Descripción breve del desarrollador
- **Proyectos Destacados:** Muestra 3 proyectos en preview
- **Experiencia:** Lista de trabajos anteriores y formación
- **Navbar:** Navegación a todas las páginas
- **Footer:** Enlaces rápidos y redes sociales

### `proyectos.html` - Galería de Proyectos

- Título "Mis Proyectos"
- Contenedor `id="proyectos-container"` que se llena dinámicamente
- Carga lista de proyectos desde la API
- Cada proyecto es un card clickeable que lleva al detalle

### `proyecto-detalle.html` - Detalle del Proyecto

- Contenedor `id="proyecto-detalle-container"`
- Lee el ID del proyecto desde la URL: `proyecto-detalle.html?id=1`
- Carga datos desde la API: `GET /proyectos/:id`
- Muestra título, descripción, URLs y tecnologías utilizadas
- Botón para volver a la lista de proyectos

### `contacto.html` - Formulario de Contacto

Formulario con campos:

- **Nombre:** Campo texto (requerido)
- **Email:** Campo email (requerido)
- **Asunto:** Campo texto (requerido)
- **Mensaje:** Textarea (requerido)

Funcionalidades:

- `id="contacto-form"` para capturar el envío
- `id="contacto-status"` para mostrar mensajes de éxito/error
- Envía `POST /mensajes` a la API
- Limpia el formulario tras envío exitoso
- Muestra confirmación durante 5 segundos

### `login.html` - Iniciar Sesión

Formulario preparado para autenticación futura:

- Campo de email
- Campo de contraseña
- Botón "Ingresar"
- `id="login-form"` para capturar datos

**Estado actual:** Solo captura datos en consola. JWT se implementará en la siguiente fase.

## Página Privada (Futura)

### `admin.html` - Panel de Administración

Maqueta del panel privado con:

- **Alerta:** "Panel en preparación para rutas privadas"
- **Sección Proyectos:** Tabla para listar y CRUD de proyectos
- **Sección Tecnologías:** Tabla para listar y CRUD de tecnologías
- **Sección Experiencias:** Tabla para listar y CRUD de experiencias
- **Sección Mensajes:** Tabla para revisar mensajes de contacto

**Estado actual:** Solo es una maqueta HTML. Funcionalidad se agregará cuando JWT esté implementado.

## Archivos JavaScript

### `api.js`

Centraliza la configuración de la API:

```javascript
const API_BASE_URL = "http://localhost:3000";
export default API_BASE_URL;
```

**Uso:**

```javascript
import API_BASE_URL from "./api.js";
const response = await fetch(`${API_BASE_URL}/proyectos`);
```

### `main.js`

Script principal que se carga en `index.html`:

```javascript
console.log("Frontend Portafolio cargado");
```

Puede contener lógica compartida en el futuro.

### `proyectos.js`

Gestiona la página de proyectos (`proyectos.html`):

- Importa `API_BASE_URL`
- Función `cargarProyectos()` que hace `GET /proyectos`
- Renderiza cards en `#proyectos-container`
- Usa `try/catch` para manejo de errores
- Muestra mensaje de error visual si falla

### `proyecto-detalle.js`

Gestiona la página de detalle (`proyecto-detalle.html`):

- Importa `API_BASE_URL`
- Lee `id` desde `URLSearchParams` de la URL
- Si no hay ID: muestra mensaje de error
- Si hay ID: hace `GET /proyectos/:id`
- Renderiza detalles del proyecto en `#proyecto-detalle-container`

### `contacto.js`

Gestiona el formulario de contacto:

- Importa `API_BASE_URL`
- Captura el evento `submit` de `#contacto-form`
- Validación básica de campos
- Envía `POST /mensajes` con datos del formulario
- Header `Content-Type: application/json`
- Muestra mensaje de éxito en `#contacto-status`
- Limpia el formulario si el envío fue exitoso
- Auto-oculta el mensaje después de 5 segundos

### `login.js`

Preparación para autenticación (futuro JWT):

- Captura el evento `submit` de `#login-form`
- Extrae email y password
- Muestra datos en consola
- Comentarios indicando próxima integración con `POST /auth/login`

**Nota:** No implementa JWT todavía. Se completará cuando el backend esté listo.

### `admin.js`

Script del panel de administración:

- Solo muestra `console.log` de inicialización
- No consume rutas privadas todavía
- Preparado para futuras funcionalidades

## CSS - `assets/css/style.css`

Estilos personalizados para el portafolio:

- **Variables CSS:** Colores y espaciados reutilizables
- **Navbar:** Fondo oscuro con hover efectos
- **Hero:** Gradiente y botones destacados
- **Cards:** Sombras y efectos hover
- **Formularios:** Estilos Bootstrap mejorados
- **Footer:** Fondo oscuro con enlaces destacados
- **Admin Panel:** Secciones con bordes y espaciado
- **Responsive:** Media queries para móviles

## Rutas de API Consumidas

### Públicas (Ya disponibles)

```http
GET /proyectos
GET /proyectos/:id
GET /tecnologias
GET /experiencias
POST /mensajes
```

### Privadas (Futuro, después de JWT)

```http
POST /proyectos
PUT /proyectos/:id
DELETE /proyectos/:id

POST /tecnologias
PUT /tecnologias/:id
DELETE /tecnologias/:id

POST /experiencias
PUT /experiencias/:id
DELETE /experiencias/:id

PATCH /mensajes/:id/leido
DELETE /mensajes/:id

GET /usuarios/perfil
POST /auth/login
```

## Cómo Usar el Proyecto

### 1. Abrir en Navegador

Abre cualquier archivo HTML directamente en el navegador:

```bash
# Desde el explorador de archivos:
# Click derecho en index.html > Abrir con > Navegador

# O desde VS Code:
# Usa la extensión "Live Server" para servidor local
```

### 2. Conectar con Backend

Asegúrate de que el backend está corriendo en `http://localhost:3000`:

```bash
cd BACKEND-PORTAFOLIO
npm start
```

El frontend intentará conectarse automáticamente.

### 3. Abrir Consola del Navegador

Presiona `F12` en el navegador para:

- Ver logs de carga
- Inspeccionar errores de fetch
- Debuggear JavaScript

### 4. Probar Formularios

- **Contacto:** Completa el formulario y envía para ver interacción con la API
- **Login:** Por ahora solo muestra datos en consola

## Convenciones del Proyecto

- **HTML5 semántico:** Uso de `<main>`, `<header>`, `<section>`, `<footer>`
- **Bootstrap 5.3:** Clases de utilidad para layout responsive
- **JavaScript modular:** Imports/exports con `type="module"`
- **Nombres de IDs:** En minúsculas con guiones: `#proyectos-container`
- **Nombres de clases CSS:** En minúsculas con guiones: `.hero`, `.admin-section`
- **No dependencies:** Sin npm, sin React, sin frameworks adicionales

## Notas Pedagógicas

Este proyecto está diseñado para enseñar:

1. **HTML5 + Bootstrap:** Estructura y diseño responsive
2. **JavaScript modular:** Imports/exports y Fetch API
3. **Consumo de APIs:** Cómo conectar frontend con backend
4. **Validación de formularios:** Manejo básico de datos
5. **Manejo de errores:** Try/catch y mensajes de usuario

Se mantiene **simple y educativo**, priorizando claridad sobre complejidad.

## Fase 2: Implementación de JWT

Cuando el backend implemente JWT:

1. Crear ruta `POST /auth/login`
2. Completar `login.js` para guardar tokens
3. Crear middleware de autenticación en frontend
4. Habilitar CRUD en `admin.js`
5. Implementar guards de navegación
6. Completar todas las rutas privadas

## Contacto y Soporte

Para dudas sobre el frontend:

- Revisa los comentarios en cada archivo JS
- Abre la consola del navegador (F12) para ver logs
- Verifica que el backend esté corriendo
- Consulta `AGENTS.md` para convenciones del proyecto
