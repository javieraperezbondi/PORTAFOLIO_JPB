# Backend Contract — Proyecto Portafolio Full Stack

## 1. Objetivo del backend

Este backend expone una API REST para administrar y consumir la información de un portafolio profesional Full Stack.

Permite gestionar proyectos, tecnologías, experiencias y mensajes de contacto.

---

## 2. Stack del proyecto

- Node.js
- Express
- PostgreSQL
- Sequelize ORM
- ES Modules
- REST Client para pruebas
- JWT más adelante para rutas privadas

---

## 3. Convenciones

### Base de datos

Las tablas se nombran en plural:

- usuarios
- proyectos
- tecnologias
- experiencias
- mensajes

La tabla intermedia se mantiene como:

- proyecto_tecnologia

### Modelos Sequelize

Los modelos se nombran en singular y PascalCase:

- Usuario
- Proyecto
- Tecnologia
- Experiencia
- Mensaje

### Rutas REST

Las rutas se nombran en plural:

- /usuarios
- /proyectos
- /tecnologias
- /experiencias
- /mensajes
- /auth

---

## 4. Estructura del proyecto


src/
├── config/
│   ├── db.js
│   └── init.sql
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
└── app.js

## 5. Relaciones del sistema
Usuario — Proyecto

Un usuario puede tener muchos proyectos.

Usuario.hasMany(Proyecto)
Proyecto.belongsTo(Usuario)

Clave foránea:

proyectos.usuario_id
Proyecto — Tecnologia

Un proyecto puede tener muchas tecnologías.
Una tecnología puede estar en muchos proyectos.

Se resuelve mediante:

proyecto_tecnologia

Relación Sequelize:

Proyecto.belongsToMany(Tecnologia)
Tecnologia.belongsToMany(Proyecto)
## 6. Endpoints públicos iniciales

En esta etapa se implementan las rutas públicas que podrá consumir el frontend del portafolio.

### Rutas públicas de lectura

GET /proyectos  
GET /proyectos/:id  
GET /tecnologias  
GET /experiencias  

Estas rutas alimentan las vistas públicas:

- Inicio
- Sobre mí
- Proyectos
- Detalle de proyecto

### Ruta pública de contacto

POST /mensajes

Esta ruta permite que un visitante envíe un mensaje desde el formulario de contacto.

Body esperado:

{
  "nombre": "Alan Turing",
  "email": "alan@computacion.dev",
  "asunto": "Consulta desde el portafolio",
  "mensaje": "Hola Pixelardo, me interesa conocer mas sobre sus proyectos."
}

Respuesta esperada:

{
  "message": "Mensaje enviado correctamente",
  "data": {
    "id": 4,
    "nombre": "Alan Turing",
    "email": "alan@computacion.dev",
    "asunto": "Consulta desde el portafolio",
    "mensaje": "Hola Pixelardo, me interesa conocer mas sobre sus proyectos.",
    "leido": false
  }
}

### Ruta pública de autenticación

POST /auth/login

Esta ruta permitirá iniciar sesión como administrador y obtener un token JWT.

Importante: esta ruta se implementará después de POST /mensajes.

No implementar todavía:

PUT
PATCH
DELETE
rutas privadas protegidas
CRUD completo
## 7. Formato estándar de respuesta
Respuesta exitosa
{
  "message": "Recurso obtenido correctamente",
  "data": {}
}
Listado exitoso
{
  "message": "Recursos obtenidos correctamente",
  "data": []
}
Recurso no encontrado
{
  "message": "Recurso no encontrado"
}

## 8. Manejo de errores

Todos los controladores deben usar:

try {
  // lógica
} catch (error) {
  next(error);
}

Los errores esperados, como un registro inexistente, se responden directamente con 404.

Los errores inesperados se envían al middleware global con:

next(error);

No crear otro middleware de errores.

## 9. Reglas para Codex/agente
No modificar server.js.
No modificar .env.
No modificar package.json.
No modificar src/config/db.js.
No usar sequelize.sync().
No cambiar nombres de tablas.
No cambiar modelos existentes sin autorización.
No crear JWT hasta que se indique.
No crear CRUD completo hasta que se indique.
Implementar cambios pequeños, verificables y consistentes.
Se permite implementar POST /mensajes como primera ruta pública de escritura.
No implementar POST /auth/login hasta que se indique explícitamente.
Pruebas rest se hacen en archivo requests/rutas.rest