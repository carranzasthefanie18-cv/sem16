const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let registros = [];

app.post('/api/marcar', (req, res) => {
    registros.push(req.body);
    res.json({ success: true });
});

app.get('/api/reportes', (req, res) => {
    res.json(registros);
});

// ✅ CAMBIO: puerto dinámico para Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));