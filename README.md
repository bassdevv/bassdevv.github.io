# bassdevv.github.io

Sitio personal hecho con **React + TypeScript + Vite**, publicado como sitio **estático** en GitHub Pages: <https://bassdevv.github.io>

## Requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22 o superior (incluye npm)

## Ejecutar desde la clonación

```bash
git clone https://github.com/bassdevv/bassdevv.github.io.git
cd bassdevv.github.io
npm install
npm run dev
```

Abre <http://localhost:5173>. El servidor de desarrollo tiene *hot reload*: los cambios en `src/` se ven al instante.

Para detenerlo: `Ctrl+C`.

### Comandos de utilidad

```bash
npm run lint                       # ESLint
npm run build && npm run preview   # build + preview en http://localhost:4173
```

## Compilar (build estático)

```bash
npm run build
```

El resultado queda en `dist/`: `index.html` y los assets compilados en `assets/`.

## Despliegue en GitHub Pages

El despliegue es automático con GitHub Actions (`.github/workflows/deploy.yml`). Cada push a `main`:

1. Instala dependencias con `npm ci` y compila con `npm run build`
2. Copia `index.html` como `404.html`, para que las rutas del lado del cliente funcionen en GitHub Pages
3. Sube `dist/` como artefacto de Pages y lo publica en <https://bassdevv.github.io>

También se puede lanzar a mano desde la pestaña **Actions → Deploy to GitHub Pages → Run workflow**.

**Configuración inicial (una sola vez):** en el repositorio, ve a **Settings → Pages → Source** y elige **GitHub Actions**.

## Estructura

```
├── .github/workflows/deploy.yml   # CI: build con Node + deploy a Pages
├── public/                        # archivos copiados tal cual a dist/
├── src/                           # código fuente React + TS
└── vite.config.ts                 # base '/' (sitio de usuario)
```
