-- init.sql
-- Proyecto integrador basico: Portafolio Full Stack
-- Base de datos de prueba para PostgreSQL
-- Version segura para clase: datos semilla sin acentos para evitar problemas de codificacion en Windows/psql.

-- Convencion utilizada:
-- Tablas en plural: usuarios, proyectos, tecnologias, experiencias, mensajes
-- Modelos Sequelize sugeridos en singular: Usuario, Proyecto, Tecnologia, Experiencia, Mensaje
-- Rutas API sugeridas en plural: /usuarios, /proyectos, /tecnologias, /experiencias, /mensajes

-- IMPORTANTE:
-- Este script elimina la base de datos si ya existe.
-- Ejecutelo desde una conexion a PostgreSQL que NO este usando la base portafolio_dev.

DROP DATABASE IF EXISTS portafolio_dev;
CREATE DATABASE portafolio_dev;

-- Conexion a la base creada
\c portafolio_dev;

-- Refuerzo de codificacion para psql
\encoding UTF8
SET client_encoding TO 'UTF8';

-- =========================
-- LIMPIEZA DE TABLAS
-- =========================
DROP TABLE IF EXISTS proyecto_tecnologia;
DROP TABLE IF EXISTS mensajes;
DROP TABLE IF EXISTS experiencias;
DROP TABLE IF EXISTS tecnologias;
DROP TABLE IF EXISTS proyectos;
DROP TABLE IF EXISTS usuarios;

-- =========================
-- TABLA USUARIOS
-- =========================
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- TABLA PROYECTOS
-- =========================
CREATE TABLE proyectos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NOT NULL,
    imagen VARCHAR(255),
    github_url VARCHAR(255),
    demo_url VARCHAR(255),
    destacado BOOLEAN DEFAULT FALSE,
    usuario_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_proyectos_usuarios
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE
);

-- =========================
-- TABLA TECNOLOGIAS
-- =========================
CREATE TABLE tecnologias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    icono VARCHAR(100)
);

-- =========================
-- TABLA INTERMEDIA PROYECTO_TECNOLOGIA
-- Relacion N:M entre proyectos y tecnologias
-- =========================
CREATE TABLE proyecto_tecnologia (
    proyecto_id INTEGER NOT NULL,
    tecnologia_id INTEGER NOT NULL,

    PRIMARY KEY (proyecto_id, tecnologia_id),

    CONSTRAINT fk_proyecto_tecnologia_proyectos
        FOREIGN KEY (proyecto_id)
        REFERENCES proyectos(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_proyecto_tecnologia_tecnologias
        FOREIGN KEY (tecnologia_id)
        REFERENCES tecnologias(id)
        ON DELETE CASCADE
);

-- =========================
-- TABLA EXPERIENCIAS
-- =========================
CREATE TABLE experiencias (
    id SERIAL PRIMARY KEY,
    empresa VARCHAR(150) NOT NULL,
    cargo VARCHAR(150) NOT NULL,
    descripcion TEXT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE
);

-- =========================
-- TABLA MENSAJES
-- =========================
CREATE TABLE mensajes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    asunto VARCHAR(150) NOT NULL,
    mensaje TEXT NOT NULL,
    leido BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- DATOS DE PRUEBA
-- Nuestro dev protagonista: Pixelardo Bugfix
-- =========================

INSERT INTO usuarios (nombre, email, password)
VALUES
('Pixelardo Bugfix', 'pixelardo@portafolio.dev', '$2b$10$password_de_prueba_encriptada');

INSERT INTO proyectos (
    titulo,
    descripcion,
    imagen,
    github_url,
    demo_url,
    destacado,
    usuario_id
)
VALUES
(
    'Cafe Codigo',
    'Aplicacion web para registrar pedidos de cafe mientras se programa sin perder la concentracion.',
    'assets/img/cafe-codigo.png',
    'https://github.com/pixelardo/cafe-codigo',
    'https://cafe-codigo.demo.dev',
    TRUE,
    1
),
(
    'BugTracker Express',
    'Sistema simple para registrar errores, asignar prioridades y hacer seguimiento de correcciones.',
    'assets/img/bugtracker-express.png',
    'https://github.com/pixelardo/bugtracker-express',
    'https://bugtracker-express.demo.dev',
    TRUE,
    1
),
(
    'Portafolio Pixelardo',
    'Portafolio personal para mostrar proyectos, tecnologias, experiencia y mensajes de contacto.',
    'assets/img/portafolio-pixelardo.png',
    'https://github.com/pixelardo/portafolio',
    'https://pixelardo.dev',
    FALSE,
    1
);

INSERT INTO tecnologias (nombre, icono)
VALUES
('HTML', 'html5'),
('CSS', 'css3'),
('Bootstrap', 'bootstrap'),
('JavaScript', 'javascript'),
('Node.js', 'nodejs'),
('Express', 'express'),
('PostgreSQL', 'postgresql'),
('Sequelize', 'sequelize');

INSERT INTO proyecto_tecnologia (proyecto_id, tecnologia_id)
VALUES
-- Cafe Codigo
(1, 1),
(1, 2),
(1, 3),
(1, 4),

-- BugTracker Express
(2, 4),
(2, 5),
(2, 6),
(2, 7),

-- Portafolio Pixelardo
(3, 1),
(3, 2),
(3, 3),
(3, 4),
(3, 5),
(3, 6),
(3, 7),
(3, 8);

INSERT INTO experiencias (
    empresa,
    cargo,
    descripcion,
    fecha_inicio,
    fecha_fin
)
VALUES
(
    'Freelance Lab',
    'Desarrollador Web Junior',
    'Desarrollo de sitios web responsivos y pequenas aplicaciones administrativas para clientes locales.',
    '2023-03-01',
    '2024-02-28'
),
(
    'Bootcamp Full Stack JS',
    'Estudiante Desarrollador Trainee',
    'Formacion intensiva en frontend, backend, bases de datos, API REST y buenas practicas con Git.',
    '2024-03-01',
    '2024-09-30'
),
(
    'Pixelardo Studio',
    'Creador de Portafolio Digital',
    'Construccion de portafolio profesional usando Node.js, Express, PostgreSQL, Sequelize y Bootstrap.',
    '2024-10-01',
    NULL
);

INSERT INTO mensajes (
    nombre,
    email,
    asunto,
    mensaje,
    leido
)
VALUES
(
    'Ada Lovelace',
    'ada@historia.dev',
    'Consulta por proyecto',
    'Hola Pixelardo, vi su portafolio y me interesa conocer mas sobre el proyecto BugTracker Express.',
    FALSE
),
(
    'Linus Torvalds',
    'linus@git.dev',
    'Revision de repositorio',
    'Buen trabajo organizando el codigo. Recomiendo mejorar el README con instrucciones de instalacion.',
    TRUE
),
(
    'Grace Hopper',
    'grace@debug.dev',
    'Felicitaciones',
    'Excelente avance. El portafolio comunica muy bien las tecnologias utilizadas.',
    FALSE
);

-- =========================
-- CONSULTAS DE VERIFICACION
-- =========================

SELECT * FROM usuarios;
SELECT * FROM proyectos;
SELECT * FROM tecnologias;
SELECT * FROM proyecto_tecnologia;
SELECT * FROM experiencias;
SELECT * FROM mensajes;
