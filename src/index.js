const app = require('./app');

// Azure Web App for Containers (y Docker) indican el puerto con la variable PORT
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`API de Tareas escuchando en el puerto ${PORT}`);
});

// Cierre ordenado cuando Docker o Azure detienen el contenedor
process.on('SIGTERM', () => {
  console.log('SIGTERM recibido, cerrando el servidor...');
  server.close(() => process.exit(0));
});
