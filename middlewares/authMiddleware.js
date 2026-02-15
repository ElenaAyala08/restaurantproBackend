const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = (req, res, next) => {
    const authHeader = req.header('Authorization');
    
    // Verifica que exista el header y que empiece con "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            ok: false,
            msg: 'Acceso denegado, formato de token inválido o inexistente' 
        });
    }

    // Extrae el token (la parte después del espacio)
    const token = authHeader.split(' ')[1];

    try {
        // Verifica el token con la clave secreta de tus variables de entorno
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        
        // Inyecta el payload (id, rol, email) en la petición para que el 
        // siguiente middleware (checkRole) pueda leerlo.
        req.usuario = payload;
        
        next();
    } catch (error) {
        // Maneja específicamente si el token caducó o si es basura
        const message = error.name === 'TokenExpiredError' 
            ? 'El token ha expirado' 
            : 'Token no válido';

        return res.status(401).json({ 
            ok: false, 
            msg: message 
        });
    }
};

module.exports = auth;