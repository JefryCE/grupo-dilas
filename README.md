# GRUPO DILAS® & DILAS Soluciones Digitales

Repositorio integral de marca, estrategia empresarial, activos gráficos y sitio web corporativo.

---

## Estructura del Proyecto

- **`docs/` — Estrategia y Manual Normativo**
  - `01-PLAN-ESTRATEGICO-Y-MARCA.md`: Arquitectura empresarial, guía paso a paso de registro en **INDECOPI (Perú)** para Clase 42 y Clase 41, portafolio comercial, modelo de ingresos recurrentes (MRR) y plan de lanzamiento de 90 días.
  - `02-MANUAL-IDENTIDAD-CORPORATIVA.md`: Paleta cromática oficial (`HEX`, `RGB`, `CMYK`), tipografías, proporciones y reglas de aplicación.

- **`brand/` — Identidad Visual y Logotipos Oficiales**
  - `manual-interactivo.html`: Tablero visual interactivo de marca (ábrelo con doble clic en cualquier navegador para ver todos los logos, copiar colores HEX y descargar archivos).
  - `logos/*.svg`: Archivos vectoriales originales escalables sin pérdida de calidad para imprenta, web, bordados y registro figurativo.
  - `logos/png/*.png`: Versiones en alta resolución con fondo transparente listas para redes sociales, WhatsApp Business, firmas y cotizaciones.

- **`web/` — Sitio Web Corporativo (DILAS Soluciones Digitales)**
  - Aplicación moderna en **React + Vite** con secciones para **Páginas Web, Plataformas Moodle/EdTech, Sistemas CRM y Software a Medida**, además de un **Cotizador Inteligente conectado a WhatsApp**.
  - `web/src/config/siteConfig.js`: Archivo único para personalizar en segundos tu número real de WhatsApp, correos y horarios.
  - `web/dist/`: Carpeta compilada lista para subir directamente a cualquier hosting (cPanel, Hostinger, Vercel, Netlify o servidor propio).

---

## Comandos Rápidos para el Sitio Web

```powershell
Set-Location "c:\PROYECTOS\PROYECTOS\GRUPO DILAS\web"

# Iniciar servidor local de desarrollo
npm run dev

# Generar compilación optimizada para subir a hosting (carpeta dist/)
npm run build
```
