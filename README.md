# ViveLosAndes - Frontend

Aplicación web y PWA para turismo inteligente en Potrerillos, Mendoza.

## Tecnologías

- Next.js 14 + TypeScript
- Tailwind CSS + Shadcn/ui
- Mapbox GL JS
- PWA (Progressive Web App)

## Características

- Landing page con clima en tiempo real
- Planes personalizados con IA
- Catálogo por rubros (gastronomía, cultural, aventura, etc)
- Reservas con pago integrado
- Mapa interactivo con geofencing
- Notificaciones por proximidad a POIs (texto + audio)
- Calendario de eventos
- Información de transporte (buses, taxis, transfers)

## Configuración local

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.local.example .env.local

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar en producción
npm start
