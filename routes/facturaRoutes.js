const express = require('express');
const router = express.Router();
const facturaController = require('../controllers/facturaController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Obtener historial y estadísticas
router.get('/', auth, facturaController.getFacturas);
router.get('/estadisticas', auth, facturaController.getEstadisticasFacturacion);

// Generar nueva factura
router.post('/', auth, checkRole('Administrador', 'Mesero'), facturaController.createFactura);

module.exports = router;