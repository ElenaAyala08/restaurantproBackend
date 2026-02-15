const Usuario = require('../models/Usuario'); 
const bcrypt = require('bcrypt');

const createAdmin = async () => {
    try {
        // 1. Verificar si ya existen usuarios para no duplicar
        const count = await Usuario.estimatedDocumentCount();
        if (count > 0) return;


        const hashedPassword = await bcrypt.hash('admin123', 10);

        const adminUsuario = new Usuario({
            nombre: 'Administrador del Sistema', // Nombre completo en un solo campo
            telefono: '00000000',               
            email: 'admin@correo.com',
            password: hashedPassword,
            rol: 'Administrador',              
            status: 'active'
        });

        await adminUsuario.save();
        console.log('Usuario administrador creado por defecto');
    } catch (error) {
        console.error('Error creando usuario por defecto:', error);
    }
};

module.exports = { createAdmin };