const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;
const INDEX_PATH = path.join(__dirname, 'public', 'index.html');

let pool = null;
let visitesMemoria = 0;

async function inicialitzaDb() {
  if (!DATABASE_URL) {
    console.log('DATABASE_URL no definida: s\'usa un comptador de prova en memòria.');
    return;
  }

  const candidat = new Pool({ connectionString: DATABASE_URL });
  try {
    await candidat.query(`
      CREATE TABLE IF NOT EXISTS visites (
        id SERIAL PRIMARY KEY,
        data TIMESTAMP DEFAULT NOW()
      )
    `);
    pool = candidat;
    console.log('PostgreSQL connectat: taula "visites" a punt.');
  } catch (err) {
    console.error('No s\'ha pogut inicialitzar PostgreSQL, s\'usa memòria:', err.message);
    await candidat.end().catch(() => {});
  }
}

async function registraVisita() {
  if (pool) {
    try {
      await pool.query('INSERT INTO visites DEFAULT VALUES');
      const { rows } = await pool.query('SELECT COUNT(*)::int AS total FROM visites');
      return { total: Number(rows[0].total), mode: 'postgres' };
    } catch (err) {
      console.error('Error en registrar la visita a PostgreSQL:', err.message);
    }
  }

  visitesMemoria += 1;
  return { total: visitesMemoria, mode: 'memoria' };
}

app.get('/api/visites', async (_req, res, next) => {
  try {
    const { total, mode } = await registraVisita();
    res.json({ visites: total, mode });
  } catch (err) {
    next(err);
  }
});

// S'ha de declarar abans d'express.static per tal que "/" registri la visita i injecti el recompte.
app.get('/', async (_req, res, next) => {
  try {
    const { total } = await registraVisita();
    const html = await fs.readFile(INDEX_PATH, 'utf8');
    res.type('html').send(html.replace('{{VISITES}}', String(total)));
  } catch (err) {
    next(err);
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/salut', (_req, res) => {
  res.json({ estat: 'ok', servei: 'KUU Homelab' });
});

inicialitzaDb().then(() => {
  app.listen(PORT, () => {
    console.log(`KUU Homelab escoltant a http://localhost:${PORT}`);
  });
});
