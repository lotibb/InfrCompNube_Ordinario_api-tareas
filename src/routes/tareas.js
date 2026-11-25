const { Router } = require('express');

const router = Router();

// Datos en memoria: se reinician cada vez que el contenedor arranca
const tareas = [
  { id: 1, titulo: 'Crear el Dockerfile', completada: false },
  { id: 2, titulo: 'Configurar GitHub Actions', completada: false },
  { id: 3, titulo: 'Desplegar en Azure', completada: false },
];
let siguienteId = 4;

function buscarTarea(req, res) {
  const id = Number(req.params.id);
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) {
    res.status(404).json({ error: `No existe la tarea con id ${req.params.id}` });
  }
  return tarea;
}

function tituloValido(titulo) {
  return typeof titulo === 'string' && titulo.trim() !== '';
}

// GET /api/tareas -> lista todas las tareas
router.get('/', (req, res) => {
  res.json(tareas);
});

// GET /api/tareas/resumen -> cuántas tareas hay, completadas y pendientes
// Va antes de "/:id" para que "resumen" no se interprete como un id
router.get('/resumen', (req, res) => {
  const completadas = tareas.filter((t) => t.completada).length;
  res.json({
    total: tareas.length,
    completadas,
    pendientes: tareas.length - completadas,
  });
});

// GET /api/tareas/:id -> obtiene una tarea
router.get('/:id', (req, res) => {
  const tarea = buscarTarea(req, res);
  if (tarea) res.json(tarea);
});

// POST /api/tareas -> crea una tarea
router.post('/', (req, res) => {
  const { titulo } = req.body ?? {};
  if (!tituloValido(titulo)) {
    return res.status(400).json({ error: 'El campo "titulo" es obligatorio y debe ser texto' });
  }
  const nueva = { id: siguienteId++, titulo: titulo.trim(), completada: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

// PUT /api/tareas/:id -> actualiza el título y/o el estado de una tarea
router.put('/:id', (req, res) => {
  const tarea = buscarTarea(req, res);
  if (!tarea) return;

  const { titulo, completada } = req.body ?? {};
  if (titulo !== undefined && !tituloValido(titulo)) {
    return res.status(400).json({ error: 'El campo "titulo" debe ser texto no vacío' });
  }
  if (completada !== undefined && typeof completada !== 'boolean') {
    return res.status(400).json({ error: 'El campo "completada" debe ser true o false' });
  }

  if (titulo !== undefined) tarea.titulo = titulo.trim();
  if (completada !== undefined) tarea.completada = completada;
  res.json(tarea);
});

// DELETE /api/tareas/:id -> elimina una tarea
router.delete('/:id', (req, res) => {
  const tarea = buscarTarea(req, res);
  if (!tarea) return;

  tareas.splice(tareas.indexOf(tarea), 1);
  res.status(204).end();
});

module.exports = router;
