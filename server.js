const express = require('express');
const app = express();
app.use(express.json()); // Necesario para recibir datos JSON
app.use(express.static('public'));

let registros = []; // Aquí se guardan las asistencias

// Recibir marcación
app.post('/api/marcar', (req, res) => {
    registros.push(req.body);
    res.json({ success: true });
});

// Enviar reportes al admin
app.get('/api/reportes', (req, res) => {
    res.json(registros);
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
