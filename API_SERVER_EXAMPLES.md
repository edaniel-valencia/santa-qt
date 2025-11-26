# Ejemplo de Servidor API REST

Este es un ejemplo simple de cómo implementar el servidor API REST para el sistema de registro.

## Opción 1: Node.js + Express

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Endpoint de registro
app.post('/api/register', async (req, res) => {
  try {
    const { nombre, apellido, edad, correo_electronico } = req.body;

    // Validaciones
    if (!nombre || !apellido || !edad || !correo_electronico) {
      return res.status(400).json({
        success: false,
        error: 'Todos los campos son obligatorios',
        details: 'Faltan campos requeridos'
      });
    }

    // Aquí va tu lógica de base de datos
    // Ejemplo: await db.insert({ nombre, apellido, edad, correo_electronico });

    console.log('Registro recibido:', { nombre, apellido, edad, correo_electronico });

    // Respuesta exitosa
    res.json({
      success: true,
      message: '¡Felicidades! Tu registro ha sido completado exitosamente. Te esperamos en el evento navideño.',
      data: {
        id: Math.random().toString(36).substr(2, 9),
        email_sent: true
      }
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: 'Error en el servidor',
      details: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor API corriendo en http://localhost:${PORT}`);
});
```

### Instalación Express:

```bash
npm install express cors
node server.js
```

---

## Opción 2: Python + Flask

```python
# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import random
import string

app = Flask(__name__)
CORS(app)

@app.route('/api/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        edad = data.get('edad')
        correo_electronico = data.get('correo_electronico')
        
        # Validaciones
        if not all([nombre, apellido, edad, correo_electronico]):
            return jsonify({
                'success': False,
                'error': 'Todos los campos son obligatorios',
                'details': 'Faltan campos requeridos'
            }), 400
        
        # Aquí va tu lógica de base de datos
        print(f'Registro recibido: {nombre} {apellido}, {edad} años, {correo_electronico}')
        
        # Respuesta exitosa
        return jsonify({
            'success': True,
            'message': '¡Felicidades! Tu registro ha sido completado exitosamente. Te esperamos en el evento navideño.',
            'data': {
                'id': ''.join(random.choices(string.ascii_lowercase + string.digits, k=9)),
                'email_sent': True
            }
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': 'Error en el servidor',
            'details': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=3000)
```

### Instalación Flask:

```bash
pip install flask flask-cors
python app.py
```

---

## Opción 3: Deno (TypeScript)

```typescript
// server.ts
import { Application, Router } from "https://deno.land/x/oak/mod.ts";
import { oakCors } from "https://deno.land/x/cors/mod.ts";

const router = new Router();

router.post("/api/register", async (ctx) => {
  try {
    const body = await ctx.request.body({ type: "json" }).value;
    const { nombre, apellido, edad, correo_electronico } = body;

    // Validaciones
    if (!nombre || !apellido || !edad || !correo_electronico) {
      ctx.response.status = 400;
      ctx.response.body = {
        success: false,
        error: "Todos los campos son obligatorios",
        details: "Faltan campos requeridos"
      };
      return;
    }

    // Aquí va tu lógica de base de datos
    console.log("Registro recibido:", { nombre, apellido, edad, correo_electronico });

    // Respuesta exitosa
    ctx.response.body = {
      success: true,
      message: "¡Felicidades! Tu registro ha sido completado exitosamente. Te esperamos en el evento navideño.",
      data: {
        id: crypto.randomUUID(),
        email_sent: true
      }
    };
  } catch (error) {
    console.error("Error:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      error: "Error en el servidor",
      details: error.message
    };
  }
});

const app = new Application();
app.use(oakCors());
app.use(router.routes());
app.use(router.allowedMethods());

console.log("Servidor API corriendo en http://localhost:3000");
await app.listen({ port: 3000 });
```

### Ejecutar con Deno:

```bash
deno run --allow-net server.ts
```

---

## Probando la API

Puedes probar el endpoint con curl:

```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 25,
    "correo_electronico": "juan@example.com"
  }'
```

## Integración con Base de Datos

Para producción, conecta el servidor con tu base de datos preferida:

- **PostgreSQL**: pg, prisma
- **MySQL**: mysql2, sequelize
- **MongoDB**: mongoose
- **SQLite**: better-sqlite3

## Variables de Entorno del Servidor

Crea un archivo `.env` en tu servidor:

```env
PORT=3000
DATABASE_URL=tu_conexion_bd
SMTP_HOST=smtp.gmail.com
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_contraseña
```
