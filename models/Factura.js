const mongoose = require('mongoose');

const facturaSchema = new mongoose.Schema({
    numeroFactura: { 
        type: String, 
        unique: true, 
        required: true 
    },
    pedido: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Order', 
        required: [true, 'El ID del pedido es obligatorio'],
        unique: true // Evita facturar dos veces el mismo pedido
    },
    metodoPago: { 
        type: String, 
        required: [true, 'El método de pago es obligatorio'],
        enum: {
            values: ['Efectivo', 'Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia'],
            message: '{VALUE} no es un método de pago válido'
        }
    },
    subtotal: { type: Number, required: true },
    impuesto: { type: Number, required: true }, // 13% IVA
    total: { type: Number, required: true },
    fecha: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Factura', facturaSchema);