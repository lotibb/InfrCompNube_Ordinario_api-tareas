const express = require('express');
const tareasRouter = require('./routes/tareas');
const { version } = require('../package.json');

const app = express();

app.use(express.json());

// Información general de la API
app.get('/', (req, res) => {
  res.json({
    nombre: 'API de Tareas',
    mensaje: 'Bienvenido a la API de Tareas',
    version,
    endpoints: ['/health', '/api/tareas', '/api/tareas/resumen'],
  });
});

// Verificación de estado (útil para Azure y para comprobar el despliegue)
app.get('/health', (req, res) => {
  res.json({ estado: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/tareas', tareasRouter);

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
