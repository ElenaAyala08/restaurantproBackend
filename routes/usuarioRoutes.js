const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/usuarioController');
const auth = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/checkRoleMiddleware');

// Solo el 'Administrador' puede ver la lista, ver por ID, crear y actualizar usuarios
router.get('/', auth, checkRole('Administrador'), UsuarioController.getUsuario);
router.get('/:id', auth, checkRole('Administrador'), UsuarioController.getUsuarioById);
router.post('/', auth, checkRole('Administrador'), UsuarioController.createUsuario);

// Login es público
router.post('/login', UsuarioController.login);

// Actualizar perfil (Solo Administrador)
router.put('/:id', auth, checkRole('Administrador'), UsuarioController.updateUsuario);

// Cambiar contraseña (Cualquier usuario autenticado puede cambiar la suya propia)
router.put('/:id/changepassword', auth, UsuarioController.changePasswordUsuario);

module.exports = router;