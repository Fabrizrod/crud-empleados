# Sistema CRUD de Empleados y Departamentos

Este es un proyecto Full-Stack desarrollado como práctica académica. Consiste en un sistema de gestión (CRUD) para administrar Departamentos y Empleados, incluyendo relaciones entre tablas y la carga física de imágenes (fotos de perfil) utilizando `multer`.

## Tecnologías Utilizadas

**Frontend:**
* React.js (Vite)
* React Router DOM (Navegación)
* Axios (Peticiones HTTP)
* Bootstrap (Diseño y UI)

**Backend:**
* Node.js con Express.js
* MySQL (Base de datos relacional vía XAMPP)
* Multer (Middleware para subida de archivos)
* Cors & Dotenv

## Estructura del Proyecto

El código está estructurado siguiendo el patrón MVC (Modelo-Vista-Controlador) para el backend y componentes funcionales para el frontend:

/proyecto-raiz
│
├── /backend                 # Servidor Node.js
│   ├── /config/db.js        # Conexión a MySQL
│   ├── /controllers         # Lógica del negocio (Cerebro)
│   ├── /routes              # Definición de Endpoints (API)
│   ├── /uploads             # Almacenamiento local de imágenes
│   └── server.js            # Archivo principal de entrada
│
└── /frontend                # Aplicación React
    ├── /src/components      # Vistas (Departamentos.jsx, Empleados.jsx)
    ├── /src/App.jsx         # Enrutamiento principal
    └── /src/main.jsx        # Punto de entrada de React


## Instalación y Uso Local

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

### 1. Base de Datos
1. Enciende Apache y MySQL en XAMPP.
2. Ve a phpMyAdmin y ejecuta el siguiente script SQL para crear la base de datos:

```sql
CREATE DATABASE db_empresa;
USE db_empresa;

CREATE TABLE departamentos (
    id_departamento INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(150) NOT NULL
);

CREATE TABLE empleados (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    foto VARCHAR(255),
    id_departamento INT,
    FOREIGN KEY (id_departamento) REFERENCES departamentos(id_departamento)
);

### 2. Levantar el Backend

Abre una terminal, entra a la carpeta backend y ejecuta:

Bash
npm install
npm run dev
(El servidor correrá en http://localhost:8080)

###3. Levantar el Frontend
Abre otra terminal, entra a la carpeta frontend y ejecuta:

Bash
npm install
npm run dev
(La aplicación web correrá en http://localhost:5173)

Endpoints de la API (Backend)
Departamentos:

GET /api/departamentos - Obtiene todos los departamentos.

POST /api/departamentos - Crea un nuevo departamento.

PUT /api/departamentos/:id - Actualiza un departamento.

DELETE /api/departamentos/:id - Elimina un departamento.

Empleados:

GET /api/empleados - Obtiene todos los empleados con su departamento asignado (JOIN).

POST /api/empleados - Crea un empleado (Soporta subida de imagen).

PUT /api/empleados/:id - Actualiza un empleado y su imagen.

DELETE /api/empleados/:id - Elimina un empleado.