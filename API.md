# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Autenticación

Todas las rutas de tareas requieren header:
```
Authorization: Bearer <token>
```

## Endpoints

### POST /auth/register
Registro de nuevo usuario

**Request:**
```json
{
  "firstName": "Juan",
  "lastName": "Pérez", 
  "email": "juan@email.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "message": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "roberto@email.com",
    "firstName": "roberto",
    "lastName": "cerquera"
  }
}
```

### POST /auth/login
Inicio de sesión

**Request:**
```json
{
  "email": "roberto@email.com",
  "password": "roberto"
}
```

**Response:**
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "roberto@email.com",
    "firstName": "roberto", 
    "lastName": "cerquera"
  }
}
```

### GET /auth/profile
Obtener perfil del usuario

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "email": "roberto@email.com",
  "firstName": "roberto",
  "lastName": "cerquera",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### GET /tasks
Listar tareas del usuario

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (opcional): `por_hacer`, `en_progreso`, `completada`

**Response:**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Completar proyecto",
      "description": "Finalizar desarrollo del sistema",
      "priority": "alta",
      "status": "en_progreso",
      "user_id": 1,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### POST /tasks
Crear nueva tarea

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "Nueva tarea",
  "description": "Descripción de la tarea",
  "priority": "media"
}
```

**Response:**
```json
{
  "message": "Tarea creada exitosamente",
  "task": {
    "id": 2,
    "title": "Nueva tarea",
    "description": "Descripción de la tarea", 
    "priority": "media",
    "status": "por_hacer",
    "user_id": 1,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

### PATCH /tasks/:id/status
Actualizar estado de tarea

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "status": "completada"
}
```

**Response:**
```json
{
  "message": "Estado de tarea actualizado",
  "task": {
    "id": 1,
    "title": "Completar proyecto",
    "description": "Finalizar desarrollo del sistema",
    "priority": "alta", 
    "status": "completada",
    "user_id": 1,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
}
```

### DELETE /tasks/:id
Eliminar tarea

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Tarea eliminada exitosamente"
}
```

## Códigos de Estado

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Valores Válidos

### Prioridades
- `alta`
- `media` 
- `baja`

### Estados
- `por_hacer`
- `en_progreso`
- `completada`