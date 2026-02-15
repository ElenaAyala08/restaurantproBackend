const Factura = require('../models/Factura');

exports.getDetalleFactura = async (req, res) => {
    try {
        // Buscamos la factura y traemos la info del pedido y del cajero/mesero
        const factura = await Factura.findById(req.params.id)
            .populate({
                path: 'pedido',
                populate: { path: 'mesa', select: 'numero' }
            })
            .populate('usuario', 'nombre email');

        if (!factura) {
            return res.status(404).json({
                ok: false,
                msg: 'La factura no existe'
            });
        }

        // Formateamos la respuesta para la vista de Facturación
        res.json({
            ok: true,
            encabezado: {
                numeroFactura: factura.numeroFactura,
                fechaEmision: factura.createdAt,
                metodoPago: factura.metodoPago
            },
            atendidoPor: factura.usuario,
            referenciaPedido: {
                idPedido: factura.pedido._id,
                mesa: factura.pedido.mesa.numero
            },
            // Los items vienen del pedido original vinculado
            items: factura.pedido.items.map(item => ({
                nombre: item.nombre,
                precio: item.precio,
                cantidad: item.cantidad,
                totalLinea: item.precio * item.cantidad
            })),
            resumenFinanciero: {
                subtotal: factura.subtotal,
                impuesto: factura.impuesto,
                total: factura.total
            }
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener el detalle de la factura',
            error: error.message
        });
    }
};