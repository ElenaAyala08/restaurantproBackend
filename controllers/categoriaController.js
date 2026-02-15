const Categoria = require('../models/Categoria');

exports.createCategoria = async (req, res) => {
    try {      
        const nuevaCategoria = new Categoria(req.body);
        await nuevaCategoria.save();

        res.status(201).json({ msg: 'Categoría creada exitosamente', categoria: nuevaCategoria });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                errores: ['Esta categoría ya existe']
            });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.getCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.find().sort({ nombre: 1 });
        res.json(categorias);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getCategoriaById = async (req, res) => {
    try {
        const categoria = await Categoria.findById(req.params.id);
        if(!categoria) return res.status(404).json({msg: 'Categoría no encontrada'});
        res.json(categoria);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCategoria = async (req, res) => {
    try {
        const updatedCategoria = await Categoria.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        
        if(!updatedCategoria) return res.status(404).json({msg: 'Categoría no encontrada'});
        
        res.json(updatedCategoria);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ ok: false, errores });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCategoria = async (req, res) => {
    try {
        const categoria = await Categoria.findByIdAndDelete(req.params.id);
        if(!categoria) return res.status(404).json({msg: 'Categoría no encontrada'});
        
        res.json({ msg: 'Categoría eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};