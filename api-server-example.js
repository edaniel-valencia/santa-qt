// Servidor API REST de ejemplo simple para desarrollo
// Para ejecutar: node api-server-example.js

import http from 'http';
import { parse } from 'url';

const PORT = 3000;

// Base de datos en memoria para desarrollo
const registrations = [];

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = parse(req.url, true);

  // Endpoint de registro
  if (parsedUrl.pathname === '/api/register' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { nombre, apellido, edad, correo_electronico } = data;

        // Validaciones
        if (!nombre || !apellido || !edad || !correo_electronico) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Todos los campos son obligatorios',
            details: 'Faltan campos requeridos'
          }));
          return;
        }

        // Validar email duplicado
        const emailExists = registrations.some(r => r.correo_electronico === correo_electronico);
        if (emailExists) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Email ya registrado',
            details: 'Este correo electrónico ya está registrado en el evento'
          }));
          return;
        }

        // Guardar registro
        const registro = {
          id: Math.random().toString(36).substr(2, 9),
          nombre,
          apellido,
          edad,
          correo_electronico,
          fecha_registro: new Date().toISOString()
        };

        registrations.push(registro);

        console.log(`✅ Nuevo registro: ${nombre} ${apellido} - ${correo_electronico}`);
        console.log(`📊 Total registros: ${registrations.length}`);

        // Respuesta exitosa
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: '¡Felicidades! Tu registro ha sido completado exitosamente. Te esperamos en el evento navideño "Santa en el Bicentenario".',
          data: {
            id: registro.id,
            email_sent: true
          }
        }));

      } catch (error) {
        console.error('❌ Error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          error: 'Error en el servidor',
          details: error.message
        }));
      }
    });
  }
  // Endpoint para listar registros (útil para debug)
  else if (parsedUrl.pathname === '/api/registrations' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      total: registrations.length,
      data: registrations
    }));
  }
  // Endpoint de salud
  else if (parsedUrl.pathname === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      message: 'API Server is running',
      timestamp: new Date().toISOString()
    }));
  }
  // 404
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Endpoint no encontrado'
    }));
  }
});

server.listen(PORT, () => {
  console.log('🎄 ═══════════════════════════════════════════════════════════ 🎄');
  console.log('🎅 Servidor API REST - Santa en el Bicentenario');
  console.log('🎄 ═══════════════════════════════════════════════════════════ 🎄');
  console.log(`\n✅ Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`\n📍 Endpoints disponibles:`);
  console.log(`   POST   http://localhost:${PORT}/api/register`);
  console.log(`   GET    http://localhost:${PORT}/api/registrations`);
  console.log(`   GET    http://localhost:${PORT}/api/health`);
  console.log('\n🔧 Este es un servidor de ejemplo para desarrollo.');
  console.log('   Para producción, usa Express, Fastify u otro framework.\n');
});
