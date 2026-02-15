const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre del platillo es obligatorio'],
        unique: true 
    },
    descripcion: { 
        type: String, 
        required: [true, 'La descripción es obligatoria'] 
    },
    precio: { 
        type: Number, 
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    categoria: { 
        type: String, 
        required: [true, 'La categoría es obligatoria'],
        enum: {
            values: ['Entradas', 'Platos Fuertes', 'Bebidas', 'Postres'],
            message: '{VALUE} no es una categoría válida'
        }
    },
    disponible: { 
        type: Boolean, 
        default: true 
    }
});

module.exports = mongoose.model('Menu', menuSchema);