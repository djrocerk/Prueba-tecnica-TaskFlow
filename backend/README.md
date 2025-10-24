# TaskFlow Backend - Node.js + Express

API REST para el sistema de gestión de tareas TaskFlow.

## 🚀 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **CORS** - Configuración de origen cruzado

## 📦 Instalación

```bash
npm install
```

## ⚙️ Configuración

Crea un archivo `.env` con:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=taskflow_db
JWT_SECRET=tu_clave_secreta_muy_segura_aqui
JWT_EXPIRE=24h
PORT=3000
```

## 🚀 Ejecución

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📚 Endpoints

### Autenticación (`/api/auth`)

#### POST `/api/auth/register`
Registrar nuevo usuario
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@email.com",
  "password": "123456"
}
```

#### POST `/api/auth/login`
Iniciar sesión
```json
{
  "email": "juan@email.com",
  "password": "123456"
}
```

#### GET `/api/auth/profile`
Obtener perfil del usuario (requiere token JWT)

### Tareas (`/api/tasks`)

#### GET `/api/tasks`
Listar tareas del usuario autenticado
Query params opcionales:
- `status`: filtrar por estado (`por_hacer`, `en_progreso`, `completada`)

#### POST `/api/tasks`
Crear nueva tarea (requiere token JWT)
```json
{
  "title": "Nueva tarea",
  "description": "Descripción de la tarea",
  "priority": "alta"
}
```

#### PATCH `/api/tasks/:id/status`
Actualizar estado de tarea (requiere token JWT)
```json
{
  "status": "en_progreso"
}
```

#### DELETE `/api/tasks/:id`
Eliminar tarea (requiere token JWT)

## 🔒 Autenticación

Todas las rutas de tareas requieren un token JWT en el header:
```
Authorization: Bearer <token>
```

## 📁 Estructura

```
backend/
├── config/
│   └── database.js          # Configuración MySQL
├── controllers/
│   ├── authController.js    # Lógica de autenticación
│   └── taskController.js    # Lógica de tareas
├── middleware/
│   └── auth.js             # Middleware JWT
├── routes/
│   ├── auth.js             # Rutas de autenticación
│   └── tasks.js            # Rutas de tareas
├── .env                    # Variables de entorno
├── package.json
└── server.js              # Servidor principal
```

## 🛡️ Seguridad

- Contraseñas hasheadas con bcrypt (salt rounds: 12)
- Tokens JWT con expiración configurable
- Validación de datos con express-validator
- Middleware de autenticación en rutas protegidas
- CORS configurado para desarrollo

## ⚠️ Notas

- Asegúrate de que MySQL esté ejecutándose
- La base de datos debe existir antes de iniciar el servidor
- Ejecuta el script `database.sql` para crear las tablas necesarias