const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Solo el Administrador debería ver las finanzas
router.get('/', auth, checkRole('Administrador'), reporteController.getSalesReport);
router.get('/ventas', auth, checkRole('Administrador'), reporteController.getSalesReport);

module.exports = router;