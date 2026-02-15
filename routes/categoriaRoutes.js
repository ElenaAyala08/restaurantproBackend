const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Ver categorías (Disponible para todos los roles autenticados)
router.get('/', auth, categoriaController.getCategorias);
router.get('/:id', auth, categoriaController.getCategoriaById);

// Gestión de categorías (Solo Administrador)
router.post('/', auth, checkRole('Administrador'), categoriaController.createCategoria);
router.put('/:id', auth, checkRole('Administrador'), categoriaController.updateCategoria);
router.delete('/:id', auth, checkRole('Administrador'), categoriaController.deleteCategoria);

module.exports = router;