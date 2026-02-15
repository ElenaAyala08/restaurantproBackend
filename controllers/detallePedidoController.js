const Order = require('../models/Pedido');

exports.getDetallePedido = async (req, res) => {
    try {
        // Buscamos el pedido por ID
        // Hacemos populate de 'mesa' para ver número/capacidad
        // Hacemos populate de 'usuario' para ver quién atendió (Carlos Mesero)
        const pedido = await Order.findById(req.params.id)
            .populate('mesa', 'numero capacidad')
            .populate('usuario', 'nombre email');

        if (!pedido) {
            return res.status(404).json({
                ok: false,
                msg: 'El pedido solicitado no existe'
            });
        }

        // Estructuramos la respuesta para que el frontend la muestre fácilmente
        res.json({
            ok: true,
            infoGeneral: {
                numeroPedido: pedido._id,
                estado: pedido.estado, // "Servido"
                fecha: pedido.createdAt
            },
            mesa: pedido.mesa,
            atendidoPor: pedido.usuario,
            items: pedido.items.map(item => ({
                nombre: item.nombre,
                descripcion: item.descripcion || 'Sin descripción',
                precio: item.precio,
                cantidad: item.cantidad,
                totalLinea: item.precio * item.cantidad
            })),
            totales: {
                subtotal: pedido.subtotal,
                impuesto: pedido.impuesto,
                total: pedido.total
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener el detalle del pedido',
            error: error.message
        });
    }
};