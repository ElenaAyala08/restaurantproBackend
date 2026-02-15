const Menu = require('../models/Menu');
require('dotenv').config();

exports.createMenu = async (req, res) => {
    try {      
        const newMenu = new Menu(req.body);
        await newMenu.save();

        res.status(201).json({ msg: 'Item del menú creado exitosamente', menu: newMenu });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                errores: ['Este nombre de platillo ya existe en el menú']
            });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.getMenu = async (req, res) => {
    try {
        const { categoria, disponible } = req.query;
        let query = {};
        
        if (categoria) query.categoria = categoria;
        if (disponible) query.disponible = disponible === 'true';

        const menuItems = await Menu.find(query);
        res.json(menuItems);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getMenuById = async (req, res) => {
    try {
        const menu = await Menu.findById(req.params.id);
        if(!menu) return res.status(404).json({msg: 'Item no encontrado'});
        res.json(menu);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateMenu = async (req, res) => {
    try {
        const updatedMenu = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        
        if(!updatedMenu) return res.status(404).json({msg: 'Item no encontrado'});
        
        res.json(updatedMenu);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.deleteMenu = async (req, res) => {
    try {
        const menu = await Menu.findByIdAndDelete(req.params.id);
        if(!menu) return res.status(404).json({msg: 'Item no encontrado'});
        
        res.json({ msg: 'Item eliminado del menú' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};