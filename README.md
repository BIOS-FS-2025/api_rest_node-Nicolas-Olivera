# 🧠 API REST con Node.js, Express y MongoDB

Entregable de creación de API utilizando **Node.js**, **Express**, **MongoDB (Mongoose)**, **JWT** y **bcryptjs**.

---

# 🚀 Características principales

* Registro e inicio de sesión de usuarios con contraseña encriptada.
* Generación y validación de tokens JWT.
* Middleware de autenticación para proteger rutas.
* CRUD completo de tareas (Create, Read, Update, Delete).
* Arquitectura MVC organizada y modular.

---

# 📂 Estructura del proyecto

```
api-rest-node/
│
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middlewares/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── .env
├── package.json
└── server.js
```

---

# ⚙️ Instalación y ejecución

1️⃣ Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/api-rest-node.git
cd api-rest-node
```

2️⃣ Instalar dependencias

```bash
npm install
```

3️⃣ Crear un archivo `.env` en la raíz con el siguiente contenido:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/api_rest
JWT_SECRET=miclavesupersecreta
```

4️⃣ Iniciar el servidor

```bash
node server.js
```

Deberías ver:

```
✅ Conectado a MongoDB
✅ Servidor corriendo en el puerto 5000
```

---
# 📡 Endpoints principales

# 🔐 Autenticación

# Registro

**POST** `/api/auth/register`
**Body (JSON):**

```json
{
  "username": "nico",
  "email": "nico@example.com",
  "password": "123456"
}
```

**Respuesta:**

```json
{ "message": "Usuario registrado correctamente" }
```

# Login

**POST** `/api/auth/login`
**Body (JSON):**

```json
{
  "email": "nico@example.com",
  "password": "123456"
}
```

**Respuesta:**

```json
{
  "message": "Login exitoso",
  "token": "JWT_TOKEN_GENERADO"
}
```

---

# 📝 CRUD de Tareas (rutas protegidas)

👉 Todas requieren el header:

```
Authorization: Bearer TU_TOKEN_DEL_LOGIN
```

# Crear tarea

**POST** `/api/tasks`
**Body (JSON):**

```json
{
  "title": "Comprar pan",
  "description": "Ir a la panadería antes de las 18:00"
}
```

**Respuesta:**

```json
{
  "_id": "672ff7e...",
  "title": "Comprar pan",
  "description": "Ir a la panadería antes de las 18:00",
  "completed": false,
  "userId": "672ff6d...",
  "createdAt": "2025-10-28T20:32:00.000Z"
}
```

# Listar tareas

**GET** `/api/tasks`
Devuelve todas las tareas creadas por el usuario autenticado.

# Actualizar tarea

**PUT** `/api/tasks/:id`
**Body (JSON):**

```json
{ "completed": true }
```

# Eliminar tarea

**DELETE** `/api/tasks/:id`
Elimina una tarea por su ID.

---

## 🧠 Tecnologías utilizadas

* Node.js
* Express
* MongoDB + Mongoose
* bcryptjs
* jsonwebtoken
* dotenv

---

## 🧩 Cómo probar con Postman

1️⃣ Registrar usuario → `/api/auth/register`
2️⃣ Login → copiar el token JWT
3️⃣ Crear tarea (POST `/api/tasks`) → agregar el header:

```
Authorization: Bearer TU_TOKEN_AQUI
```

4️⃣ Consultar, actualizar y eliminar tareas.
