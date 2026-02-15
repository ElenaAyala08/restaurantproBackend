const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Obtener menú (público o para meseros/admins)
router.get('/', auth, menuController.getMenu);
router.get('/:id', auth, menuController.getMenuById);

// Gestión del menú (solo Admin o Cocinero)
router.post('/', auth, checkRole('Administrador', 'Cocinero'), menuController.createMenu);
router.put('/:id', auth, checkRole('Administrador', 'Cocinero'), menuController.updateMenu);
router.delete('/:id', auth, checkRole('Administrador'), menuController.deleteMenu);

module.exports = router;