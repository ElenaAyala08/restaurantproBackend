const Usuario = require('../models/Usuario');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.createUsuario = async (req, res) => {
    try {
        const { nombre, email, telefono, password, confirmPassword, rol, status } = req.body;

        // Validación manual: ¿Las contraseñas coinciden?
        if (password !== confirmPassword) {
            return res.status(400).json({
                ok: false,
                errores: ['Las contraseñas no coinciden']
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Se crea el usuario
        const newUsuario = new Usuario({ 
            nombre, 
            email, 
            telefono, 
            rol, 
            status, 
            password: hashedPassword 
        });
        
        await newUsuario.save();

        res.status(201).json({ msg: 'Usuario registrado exitosamente' });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }

        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                errores: ['El correo electrónico ya está registrado']
            });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const usuario = await Usuario.findOne({ email, status: 'active' });
        if (!usuario) return res.status(400).json({ msg: 'Usuario no encontrado' });

        const validPass = await bcrypt.compare(password, usuario.password);
        if (!validPass) return res.status(400).json({ msg: 'Contraseña incorrecta' });

        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol, email: usuario.email },
            process.env.JWT_SECRET || 'secret_key',
            { expiresIn: '8h' }
        );

        res.json({
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUsuario = async (req, res) => {
    try {
        const { nombre } = req.query;
        let query = {};
        // Búsqueda por nombre completo
        if (nombre) query.nombre = { $regex: nombre, $options: 'i' };

        const usuarios = await Usuario.find(query).select('-password'); // Excluimos password por seguridad
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUsuarioById = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id).select('-password');
        if(!usuario) return res.status(404).json({msg: 'Usuario no encontrado'});
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUsuario = async (req, res) => {
    try {
        const data = req.body;
        delete data.password; // Evitamos que se actualice el password por esta vía
        
        const updatedUsuario = await Usuario.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
        res.json(updatedUsuario);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.changePasswordUsuario = async (req, res) => {
    try {
        const { id } = req.usuario;
        if(id !== req.params.id) {
            return res.status(403).json({ msg: 'No tienes permiso para cambiar esta contraseña' });
        }

        const { currentPassword, newPassword } = req.body;
        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) return res.status(404).json({ msg: 'Usuario no encontrado' });

        const validPass = await bcrypt.compare(currentPassword, usuario.password);
        if (!validPass) return res.status(400).json({ msg: 'Contraseña actual incorrecta' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        
        await Usuario.findByIdAndUpdate(req.params.id, { password: hashedPassword });
        res.json({ msg: 'Contraseña actualizada correctamente' });
    } catch (error) {     
        res.status(500).json({ error: error.message });
    }
};