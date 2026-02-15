const Pedido = require('../models/Pedido');
const Reporte = require('../models/Reporte');

exports.getSalesReport = async (req, res) => {
    try {
        const { rango } = req.query; // 'hoy', 'semana', 'mes', 'todo'
        let fechaInicio = new Date(0); // Por defecto "Todo"
        const ahora = new Date();

        // Configuración de rangos de fecha
        if (rango === 'hoy') {
            fechaInicio = new Date(ahora.setHours(0, 0, 0, 0));
        } else if (rango === 'semana') {
            fechaInicio = new Date(ahora.setDate(ahora.getDate() - 7));
        } else if (rango === 'mes') {
            fechaInicio = new Date(ahora.setMonth(ahora.getMonth() - 1));
        }

        const matchStage = { createdAt: { $gte: fechaInicio }, estado: 'pagado' };

        // 1. Estadísticas Generales (Ingresos, Facturas, Ticket Promedio)
        const stats = await Pedido.aggregate([
            { $match: matchStage },
            { 
                $group: {
                    _id: null,
                    ingresosTotales: { $sum: "$total" },
                    facturasPagadas: { $sum: 1 },
                    subtotalGeneral: { $sum: "$subtotal" },
                    impuestosTotales: { $sum: "$impuesto" }
                }
            }
        ]);

        const general = stats[0] || { ingresosTotales: 0, facturasPagadas: 0, subtotalGeneral: 0, impuestosTotales: 0 };
        const ticketPromedio = general.facturasPagadas > 0 ? (general.ingresosTotales / general.facturasPagadas) : 0;

        // 2. Ventas por Categoría
        const porCategoria = await Pedido.aggregate([
            { $match: matchStage },
            { $unwind: "$items" },
            { 
                $group: {
                    _id: "$items.categoria",
                    ventas: { $sum: { $multiply: ["$items.precio", "$items.cantidad"] } }
                }
            }
        ]);

        // 3. Items más vendidos
        const masVendidos = await Pedido.aggregate([
            { $match: matchStage },
            { $unwind: "$items" },
            { 
                $group: {
                    _id: "$items.nombre",
                    unidades: { $sum: "$items.cantidad" },
                    totalVentas: { $sum: { $multiply: ["$items.precio", "$items.cantidad"] } }
                }
            },
            { $sort: { unidades: -1 } },
            { $limit: 5 }
        ]);

        // 4. Facturas Recientes (Últimas 10)
        const facturasRecientes = await Pedido.find(matchStage)
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            resumen: {
                ingresosTotales: general.ingresosTotales,
                facturasPagadas: general.facturasPagadas,
                ticketPromedio: ticketPromedio,
                pedidosTotales: await Pedido.countDocuments({ createdAt: { $gte: fechaInicio } })
            },
            porCategoria,
            masVendidos,
            facturasRecientes
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};