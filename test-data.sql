-- Datos de prueba para TaskFlow
-- Ejecutar después de crear las tablas principales

-- Usuario de prueba
INSERT INTO users (email, password_hash, first_name, last_name) VALUES 
('demo@taskflow.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBYKo6bCOokE4S', 'Usuario', 'Demo');

-- Obtener el ID del usuario (será 1 si es el primero)
SET @user_id = LAST_INSERT_ID();

-- Tareas de ejemplo
INSERT INTO tasks (title, description, priority, status, user_id) VALUES 
('Configurar base de datos', 'Instalar MySQL y crear las tablas necesarias para el proyecto', 'alta', 'completada', @user_id),
('Desarrollar API REST', 'Crear endpoints para autenticación y gestión de tareas', 'alta', 'completada', @user_id),
('Diseñar interfaz de usuario', 'Crear componentes de Angular para login, registro y dashboard', 'media', 'en_progreso', @user_id),
('Implementar autenticación JWT', 'Configurar sistema de tokens para seguridad de la aplicación', 'alta', 'completada', @user_id),
('Realizar pruebas finales', 'Verificar funcionamiento completo del sistema antes del despliegue', 'media', 'por_hacer', @user_id);

-- Mostrar datos insertados
SELECT 'Usuario creado:' as info;
SELECT id, email, first_name, last_name, created_at FROM users WHERE email = 'demo@taskflow.com';

SELECT 'Tareas creadas:' as info;
SELECT id, title, priority, status, created_at FROM tasks WHERE user_id = @user_id ORDER BY created_at;

-- Credenciales de acceso
SELECT 'Credenciales de prueba:' as info;
SELECT 'Email: demo@taskflow.com' as email, 'Password: 123456' as password;