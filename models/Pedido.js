const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    mesa: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Mesa',
        required: [true, 'La mesa es obligatoria']
    },
    items: [{
        menuId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Menu',
            required: true
        },
        nombre: String,
        categoria: String,
        precio: Number,
        cantidad: { type: Number, default: 1 },
        nota: String
    }],
    subtotal: { type: Number, required: true },
    impuesto: { type: Number, required: true },
    total: { type: Number, required: true },
    estado: {
        type: String,
        enum: ['pendiente', 'servido', 'pagado', 'cancelado'],
        default: 'pendiente'
    }
}, { timestamps: true });

module.exports = mongoose.model('Pedido', orderSchema);