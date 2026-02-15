const Pedido = require('../models/Pedido');
const Mesa = require('../models/Mesa');

exports.createPedido = async (req, res) => {
    try {
        const { mesa, items } = req.body;

        // 1. Calcular Totales
        const subtotal = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
        const impuesto = subtotal * 0.13;
        const total = subtotal + impuesto;

        // 2. Crear el pedido
        const newPedido = new Pedido({
            mesa,
            items,
            subtotal,
            impuesto,
            total
        });

        await newPedido.save();

        // 3. Opcional: Cambiar el estado de la mesa a 'ocupada'
        await Mesa.findByIdAndUpdate(mesa, { estado: 'ocupada' });

        res.status(201).json({ 
            ok: true, 
            msg: 'Pedido creado exitosamente', 
            pedido: newPedido 
        });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

exports.getPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find().populate('mesa', 'numero capacidad');
        res.json(pedidos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};