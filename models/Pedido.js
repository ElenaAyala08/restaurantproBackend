const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    mesa: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Mesa', 
        required: [true, 'La mesa es obligatoria'] 
    },
    items: [{
        nombre: String,
        categoria: String,
        precio: Number,
        cantidad: { type: Number, default: 1 }
    }],
    subtotal: { type: Number, required: true },
    impuesto: { type: Number, required: true }, 
    total: { type: Number, required: true },
    estado: { 
        type: String, 
        enum: ['pendiente', 'servido', 'pagado', 'cancelado', 'servido'], 
        default: 'pendiente' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Pedido', orderSchema);