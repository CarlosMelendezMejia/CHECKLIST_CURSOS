const express = require('express');
const path = require('path');
const fs = require('fs/promises');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'cursos_dgapa.json');

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Lectura del catálogo
app.get('/api/cursos', async (req, res) => {
  try {
    const text = await fs.readFile(DATA_FILE, 'utf-8');
    const data = text.trim() ? JSON.parse(text) : [];
    res.json(data);
  } catch (err) {
    if (err.code === 'ENOENT') return res.json([]);
    console.error('Error leyendo cursos_dgapa.json:', err);
    res.status(500).json({ error: 'No se pudo leer cursos_dgapa.json' });
  }
});

// Guardado del catálogo completo (se sobrescribe el archivo entero)
let writing = false; // evita escrituras simultáneas que se pisen entre sí
app.post('/api/cursos', async (req, res) => {
  const data = req.body;
  if (!Array.isArray(data)) {
    return res.status(400).json({ error: 'Se esperaba una lista de cursos' });
  }
  while (writing) await new Promise(r => setTimeout(r, 30));
  writing = true;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    res.json({ ok: true });
  } catch (err) {
    console.error('Error guardando cursos_dgapa.json:', err);
    res.status(500).json({ error: 'No se pudo guardar cursos_dgapa.json' });
  } finally {
    writing = false;
  }
});

app.listen(PORT, () => {
  console.log(`Control de procesos DGAPA escuchando en http://localhost:${PORT}`);
});
