# TaskFlow

Sistema de gestión de tareas con autenticación JWT desarrollado con Node.js + Express y Angular.

## Descripción

Aplicación web full-stack para gestionar tareas personales con tablero tipo Kanban, autenticación de usuarios y estados de tareas (Por hacer, En progreso, Completada).

## Tecnologías

### Backend
- Node.js + Express
- MySQL
- JWT para autenticación
- bcryptjs para hash de contraseñas

### Frontend
- Angular 17
- TypeScript
- CSS3 responsive

### Base de Datos
- MySQL con relaciones entre usuarios y tareas

## Instalación

### Prerrequisitos
- Node.js v16+
- MySQL v8.0+
- Angular CLI

### 1. Clonar repositorio
```bash
git clone https://github.com/djrocerk/Prueba-tecnica-TaskFlow.git
cd taskflow-app
```

### 2. Base de datos
Ejecutar script SQL en MySQL:
```bash
mysql -u root -p < database.sql
```

### 3. Backend
```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus credenciales
npm run dev
```

### 4. Frontend
```bash
cd frontend/taskflow-frontend
npm install
ng serve
```

## Variables de Entorno

Copiar `backend/.env.example` a `backend/.env` y configurar:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=taskflow_db
JWT_SECRET=clave_secreta_segura
JWT_EXPIRE=24h
PORT=3000
```

## Comandos

### Backend
```bash
npm start      # Producción
npm run dev    # Desarrollo con nodemon
```

### Frontend
```bash
ng serve       # Desarrollo
ng build       # Construcción
```

## URLs

- Frontend: http://localhost:4200
- API Backend: http://localhost:3000

## Estructura del Proyecto

```
taskflow-app/
├── backend/           # API REST
├── frontend/          # App Angular
├── database.sql       # Script BD
└── README.md
```
