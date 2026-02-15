const express = require('express');
const router = express.Router();
const detallePedidoController = require('../controllers/detallePedidoController');
const auth = require('../middlewares/authMiddleware');

// Obtener el detalle completo para la vista de "Pedido #1"
router.get('/:id', auth, detallePedidoController.getDetallePedido);

module.exports = router;