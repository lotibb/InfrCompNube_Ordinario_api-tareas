const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let base;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

const json = (metodo, cuerpo) => ({
  method: metodo,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(cuerpo),
});

test('GET / devuelve la información de la API', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  const datos = await res.json();
  assert.equal(datos.nombre, 'API de Tareas');
  assert.ok(datos.version);
});

test('GET /health responde ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).estado, 'ok');
});

test('GET /api/tareas lista las tareas iniciales', async () => {
  const res = await fetch(`${base}/api/tareas`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).length, 3);
});

test('GET /api/tareas/resumen cuenta las tareas', async () => {
  const res = await fetch(`${base}/api/tareas/resumen`);
  assert.equal(res.status, 200);
  const resumen = await res.json();
  assert.equal(resumen.total, 3);
  assert.equal(resumen.completadas + resumen.pendientes, resumen.total);
});

test('POST /api/tareas crea una tarea', async () => {
  const res = await fetch(`${base}/api/tareas`, json('POST', { titulo: 'Probar en Postman' }));
  assert.equal(res.status, 201);
  const tarea = await res.json();
  assert.equal(tarea.titulo, 'Probar en Postman');
  assert.equal(tarea.completada, false);
});

test('POST /api/tareas sin título devuelve 400', async () => {
  const res = await fetch(`${base}/api/tareas`, json('POST', {}));
  assert.equal(res.status, 400);
});

test('POST con JSON inválido devuelve 400', async () => {
  const res = await fetch(`${base}/api/tareas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ esto no es json',
  });
  assert.equal(res.status, 400);
});

test('PUT /api/tareas/:id marca una tarea como completada', async () => {
  const res = await fetch(`${base}/api/tareas/1`, json('PUT', { completada: true }));
  assert.equal(res.status, 200);
  assert.equal((await res.json()).completada, true);
});

test('PUT con "completada" no booleano devuelve 400', async () => {
  const res = await fetch(`${base}/api/tareas/1`, json('PUT', { completada: 'si' }));
  assert.equal(res.status, 400);
});

test('GET /api/tareas/:id inexistente devuelve 404', async () => {
  const res = await fetch(`${base}/api/tareas/999`);
  assert.equal(res.status, 404);
});

test('DELETE /api/tareas/:id elimina la tarea', async () => {
  const res = await fetch(`${base}/api/tareas/2`, { method: 'DELETE' });
  assert.equal(res.status, 204);
  const despues = await fetch(`${base}/api/tareas/2`);
  assert.equal(despues.status, 404);
});

test('Ruta desconocida devuelve 404', async () => {
  const res = await fetch(`${base}/no-existe`);
  assert.equal(res.status, 404);
});
