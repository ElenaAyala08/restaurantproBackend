const mongoose = require('mongoose');

const reporteSchema = new mongoose.Schema({
    tipoReporte: { 
        type: String, 
        required: [true, 'El tipo de reporte es obligatorio'],
        enum: {
            values: ['hoy', 'semana', 'mes', 'todo'],
            message: '{VALUE} no es un rango válido (hoy, semana, mes, todo)'
        }
    },
    resumen: {
        ingresosTotales: { type: Number, default: 0 },
        facturasPagadas: { type: Number, default: 0 },
        ticketPromedio: { type: Number, default: 0 },
        pedidosTotales: { type: Number, default: 0 }
    },
    porCategoria: [{
        _id: { type: String }, // Nombre de la categoría
        ventas: { type: Number, default: 0 }
    }],
    masVendidos: [{
        nombre: { type: String },
        unidades: { type: Number },
        totalVentas: { type: Number }
    }],
    fechaGenerado: { 
        type: Date, 
        default: Date.now 
    },
    generadoPor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, 'El usuario que genera el reporte es obligatorio']
    }
}, { timestamps: true });

module.exports = mongoose.model('Reporte', reporteSchema);