const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Los vendedores (meseros) y admins pueden crear y ver pedidos
router.get('/', auth, checkRole('Administrador', 'Mesero'), pedidoController.getPedidos);
router.post('/', auth, checkRole('Administrador', 'Mesero'), pedidoController.createPedido);
router.get('/:id', auth, checkRole('Administrador', 'Mesero'), pedidoController.getPedidoById);
router.put('/:id', auth, checkRole('Administrador', 'Mesero'), pedidoController.updatePedido);

module.exports = router;