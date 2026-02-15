const express = require('express');
const router = express.Router();
const detalleFacturaController = require('../controllers/detalleFacturaController');
const auth = require('../middlewares/authMiddleware');

// Ruta para ver el detalle de una factura específica por su ID
router.get('/:id', auth, detalleFacturaController.getDetalleFactura);

module.exports = router;