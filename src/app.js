const express = require('express');
require('dotenv').config();

const characterRoutes = require('./routes/characterRoutes');
const battleRoutes = require('./routes/battleRoutes');

const app = express();
app.use(express.json());

app.use('/api/characters', characterRoutes);
app.use('/api/battle', battleRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'RPG API funcionando ✅', version: '1.0' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});