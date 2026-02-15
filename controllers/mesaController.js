const Mesa = require('../models/Mesa');
require('dotenv').config();

exports.createMesa = async (req, res) => {
    try {      
        const newMesa = new Mesa(req.body);
        await newMesa.save();

        res.status(201).json({ msg: 'Mesa registrada exitosamente', mesa: newMesa });
    } catch (error) {
        // Manejar errores de validación (ej. estado no permitido)
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        // Manejar duplicados (ej. mismo número de mesa)
        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                errores: ['El número de mesa ya está registrado']
            });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.getMesa = async (req, res) => {
    try {
        const { numero, estado } = req.query;
        let query = {};
        
        if (numero) query.numero = numero;
        if (estado) query.estado = estado; // Para filtrar por disponible, ocupada o reservada

        const mesas = await Mesa.find(query);
        res.json(mesas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getMesaById = async (req, res) => {
    try {
        const mesa = await Mesa.findById(req.params.id);
        if(!mesa) return res.status(404).json({msg: 'Mesa no encontrada'});
        res.json(mesa);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateMesa = async (req, res) => {
    try {
        // Usamos { new: true } para que devuelva el objeto ya actualizado
        const updatedMesa = await Mesa.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        
        if(!updatedMesa) return res.status(404).json({msg: 'Mesa no encontrada'});
        
        res.json(updatedMesa);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }

        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                errores: ['El número de mesa ya está en uso']
            });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.deleteMesa = async (req, res) => {
    try {
        const mesa = await Mesa.findByIdAndDelete(req.params.id);
        if(!mesa) return res.status(404).json({msg: 'Mesa no encontrada'});
        
        res.json({ msg: 'Mesa eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};