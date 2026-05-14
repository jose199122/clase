const express = require('express');
const cors = require('cors');
const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Institución Académica funcionando correctamente',
    endpoints: ['/api/alumnos', '/api/profesores', '/api/encargados']
  });
});

app.use('/api/alumnos', require('./routes/alumnos'));
app.use('/api/profesores', require('./routes/profesores'));
app.use('/api/encargados', require('./routes/encargados'));

db.init();

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
