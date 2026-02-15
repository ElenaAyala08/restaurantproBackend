const Factura = require('../models/Factura');
const Order = require('../models/Pedido');
const Table = require('../models/Mesa');

exports.createFactura = async (req, res) => {
    try {
        const { pedidoId, metodoPago } = req.body;

        // 1. Buscar el pedido y validar que exista
        const pedido = await Order.findById(pedidoId);
        if (!pedido) return res.status(404).json({ msg: 'Pedido no encontrado' });

        // 2. Generar número correlativo (FAC-000001)
        const conteoFacturas = await Factura.countDocuments();
        const numeroFactura = `FAC-${(conteoFacturas + 1).toString().padStart(6, '0')}`;

        // 3. Crear la factura con los datos del pedido
        const nuevaFactura = new Factura({
            numeroFactura,
            pedido: pedidoId,
            metodoPago,
            subtotal: pedido.subtotal,
            impuesto: pedido.impuesto,
            total: pedido.total
        });

        await nuevaFactura.save();

        // 4. Actualizar estados: Pedido -> Pagado | Mesa -> Disponible
        await Order.findByIdAndUpdate(pedidoId, { estado: 'pagado' });
        if (pedido.mesa) {
            await Table.findByIdAndUpdate(pedido.mesa, { estado: 'disponible' });
        }

        res.status(201).json({ 
            msg: 'Factura generada con éxito y mesa liberada', 
            factura: nuevaFactura 
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ ok: false, errores: ['Este pedido ya tiene una factura generada'] });
        }
        res.status(500).json({ error: error.message });
    }
};

exports.getFacturas = async (req, res) => {
    try {
        const facturas = await Factura.find()
            .populate({
                path: 'pedido',
                populate: { path: 'mesa', select: 'numero' }
            })
            .sort({ createdAt: -1 });
        res.json(facturas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getEstadisticasFacturacion = async (req, res) => {
    try {
        const generadas = await Factura.countDocuments();
        const pendientes = await Order.countDocuments({ estado: 'servido' });
        
        res.json({
            facturasGeneradas: generadas,
            pendientesFacturar: pendientes,
            totalPedidosServidos: generadas + pendientes
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};