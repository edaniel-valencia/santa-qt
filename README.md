# Santa en el Bicentenario - Sistema de Registro

Aplicación web para el registro de participantes al evento navideño "Santa en el Bicentenario" organizado por Quito Turismo.

## 🎄 Tech Stack

- **Vite** - Build tool y dev server
- **TypeScript** - Type safety
- **React 18** - UI framework
- **shadcn-ui** - Component library
- **Tailwind CSS** - Styling
- **REST API** - Backend integration

## 📋 Requisitos Previos

- Node.js v18+ y npm instalados
- API REST backend configurada y ejecutándose

Se recomienda usar nvm: [Guía de instalación nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

## 🚀 Instalación

1. Clonar el repositorio
2. Instalar dependencias:

```sh
npm install
```

3. Configurar variables de entorno:

```sh
cp .env.example .env
```

Edita `.env` y configura la URL de tu API:

```env
VITE_API_BASE_URL=http://tu-api.com/api
```

## 💻 Desarrollo

### Inicio Rápido (con servidor API de ejemplo)

**Terminal 1 - Servidor API:**
```sh
npm run api:dev
```

**Terminal 2 - Frontend:**
```sh
npm run dev
```

La aplicación estará disponible en `http://localhost:8081`
La API estará disponible en `http://localhost:3000`

### Solo Frontend

Si ya tienes tu API REST ejecutándose:

```sh
npm run dev
```

## 🏗️ Build para Producción

Construir la aplicación:

```sh
npm run build
```

Vista previa del build:

```sh
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/        # Componentes React
│   ├── ui/           # Componentes de UI base (shadcn)
│   └── ChristmasEventRegistration.tsx  # Formulario principal
├── pages/            # Páginas de la aplicación
├── services/         # Servicios de integración
│   └── api.ts        # Cliente REST API
├── hooks/            # React hooks personalizados
├── lib/              # Utilidades
└── main.tsx          # Entry point
```

## 🔌 API REST

El frontend se conecta a una API REST que debe implementar el siguiente endpoint:

### POST `/api/register`

Registra un nuevo participante.

**Request Body:**
```json
{
  "nombre": "string",
  "apellido": "string",
  "edad": number,
  "correo_electronico": "string"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "¡Registro exitoso!",
  "data": { ... }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Error description",
  "details": "Detailed error message"
}
```

## 🎨 Características

- ✨ Diseño navideño temático
- 🎅 Animaciones festivas (copos de nieve, estrellas)
- 📱 Responsive design
- ✅ Validación de formularios
- 🔄 Loading states y feedback de usuario
- 🎁 Modal de registro
- 🌐 Enlaces a redes sociales

## 🛠️ Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run build:dev` - Build con sourcemaps
- `npm run preview` - Preview del build
- `npm run lint` - Ejecutar ESLint

## 📧 Soporte

Para problemas o preguntas: soporte@quito-turismo.gob.ec
