const express = require('express');
const router = express.Router();
const mesaController = require('../controllers/mesaController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

router.get('/', auth, checkRole('Administrador', 'Mesero', 'Cocinero'), mesaController.getMesa);
router.get('/:id', auth, checkRole('Administrador', 'Mesero', 'Cocinero'), mesaController.getMesaById);
router.post('/', auth, checkRole('Administrador', 'Mesero'), mesaController.createMesa);
router.put('/:id', auth, checkRole('Administrador', 'Mesero'), mesaController.updateMesa);
router.delete('/:id', auth, checkRole('Administrador', 'Mesero'), mesaController.deleteMesa);

module.exports = router;