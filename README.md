# Header Spa Beauty

Landing page de spa/beauty construida con **HTML + Sass + Vite**, pensada para desplegar en GitHub Pages.

## Demo en vivo 🌍

👉 **Ver sitio publicado:** [https://fidelincidane.github.io/header-spa-beauty/](https://fidelincidane.github.io/header-spa-beauty/)

## Captura del proyecto 📸

![Captura de Header Spa Beauty](./img/captura-home.png)

## Tecnologias 🛠️

- **Frontend:** HTML5 + JavaScript (ES Modules)
- **Estilos:** Sass (SCSS)
- **Build/Dev Server:** Vite
- **Deploy:** gh-pages

## Requisitos 📋

- Node.js 18+
- npm 9+

## Instalacion local 🚀

```bash
# 1) Instalar dependencias
npm install

# 2) Ejecutar en desarrollo
npm run dev
```

## Scripts disponibles ⚙️

- `npm run dev` - inicia servidor local con Vite
- `npm run build` - genera build de produccion en `dist/`
- `npm run preview` - previsualiza el build generado
- `npm run deploy` - publica `dist/` en GitHub Pages

## Despliegue en GitHub Pages 🌐

### Archivos de configuracion clave 📁

- `package.json` (scripts de build/deploy)
- `vite.config.js` (configuracion de Vite)

### Pasos ✅

1. **Construir proyecto**
   - `npm run build`
2. **Publicar en GitHub Pages**
   - `npm run deploy`
3. **Verificar en GitHub**
   - Revisa en Settings -> Pages que la rama de Pages este activa

## Estructura principal 🧱

```text
.
|- index.html
|- main.js
|- sass/
|- css/
|- img/
|- vite.config.js
|- AGENTS.md
|- REQUERIMIENTOS.md
`- package.json
```

## Caracteristicas de la pagina ✨

- Header con navegacion principal
- Hero con CTA "Book Now"
- Seccion de tratamientos destacados
- Seccion de testimonios