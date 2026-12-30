const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/salut', (_req, res) => {
  res.json({ estat: 'ok', servei: 'KUU Homelab' });
});

app.listen(PORT, () => {
  console.log(`KUU Homelab escoltant a http://localhost:${PORT}`);
});
