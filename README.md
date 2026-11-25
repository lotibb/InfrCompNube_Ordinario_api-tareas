# API de Tareas

API REST sencilla en Node.js + Express para gestionar una lista de tareas. Se usa como backend del proyecto de despliegue automático en Azure con Docker y GitHub Actions.

Los datos se guardan en memoria, así que se reinician cada vez que arranca el contenedor.

## Ejecutar en local

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # reinicia automáticamente al guardar cambios
npm test         # pruebas automáticas
```

El puerto se configura con la variable de entorno `PORT` (por defecto `3000`).

## Endpoints

| Método | Ruta               | Descripción                         |
|--------|--------------------|-------------------------------------|
| GET    | `/`                | Información y versión de la API     |
| GET    | `/health`          | Estado del servicio                 |
| GET    | `/api/tareas`      | Lista todas las tareas              |
| GET    | `/api/tareas/resumen` | Total de tareas, completadas y pendientes |
| GET    | `/api/tareas/:id`  | Obtiene una tarea                   |
| POST   | `/api/tareas`      | Crea una tarea                      |
| PUT    | `/api/tareas/:id`  | Actualiza el título o el estado     |
| DELETE | `/api/tareas/:id`  | Elimina una tarea                   |

### Ejemplos de cuerpo (JSON)

Crear una tarea (`POST /api/tareas`):

```json
{ "titulo": "Probar la API en Postman" }
```

Marcar como completada (`PUT /api/tareas/1`):

```json
{ "completada": true }
```
