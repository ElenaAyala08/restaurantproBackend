const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
    numero: { 
        type: Number, 
        required: [true, 'El número de mesa es obligatorio'], 
        unique: true 
    },
    capacidad: { 
        type: Number, 
        required: [true, 'La capacidad de personas es obligatoria'],
        min: [1, 'La capacidad mínima debe ser de al menos 1 persona']
    },
    estado: { 
        type: String, 
        required: [true, 'El estado es obligatorio'],
        enum: {
            values: ['disponible', 'ocupada', 'reservada'],
            message: '{VALUE} no es un estado válido (disponible, ocupada o reservada)'
        },
        default: 'disponible'
    }
}, { timestamps: true }); 

module.exports = mongoose.model('Mesa', tableSchema);