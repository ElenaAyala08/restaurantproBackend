const express = require('express');
const connectDB = require('./config/mongoConfig');
const cors = require('cors');
const app = express();
const { createAdmin } = require('./libs/initialSetup');
// 1. Conectar BD
connectDB();
app.use(cors());
app.use(express.json());
app.use('/api/usuario', require('./routes/usuarioRoutes'));
app.use('/api/mesas', require('./routes/mesaRoutes')); 
app.use('/api/categorias', require('./routes/categoriaRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/pedidos', require('./routes/pedidoRoutes'));
app.use('/api/facturas', require('./routes/facturaRoutes'));
app.use('/api/reportes', require('./routes/reporteRoutes'));
app.use('/api/detallepedido', require('./routes/detallePedidoRoutes'));
app.use('/api/detallefactura', require('./routes/detalleFacturaRoutes'));

createAdmin();
app.get('/api/status', (req, res) => {
    res.json({ status: 'conectado' });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://127.0.0.1:${PORT}`);
});
