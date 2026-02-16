const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre completo es obligatorio'] 
    },
    telefono: { 
        type: String 
    },    
    email: { 
        type: String, 
        required: [true, 'El email es obligatorio'],
        unique: true 
    },   
    rol: { 
        type: String, 
        required: [true, 'El rol es obligatorio'],
        enum: {
            values: ['Administrador', 'Mesero', 'Cocinero'],
            message: '{VALUE} no es un rol válido'
        },
        default: 'Mesero' 
    },
    password: { 
        type: String, 
        required: [true, 'La contraseña es obligatoria'] 
    },
    status: { 
        type: String, 
        required: [true, 'El estado es obligatorio'],
        enum: {
            values: ['active', 'inactive'],
            message: '{VALUE} no es un estado válido'
        },
        default: 'active'
    }
});

module.exports = mongoose.model('Usuario', usuarioSchema);