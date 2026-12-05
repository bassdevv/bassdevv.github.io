# bassdevv.github.io

Sitio personal hecho con **React + TypeScript + Vite**, dockerizado y publicado como sitio **estático** en GitHub Pages: <https://bassdevv.github.io>

## Requisitos

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (incluye Docker Compose)

## Ejecutar desde la clonación

```bash
git clone https://github.com/bassdevv/bassdevv.github.io.git
cd bassdevv.github.io
docker compose up --build
```

Abre <http://localhost:5173>. El servidor de desarrollo tiene *hot reload*: los cambios en `src/` se ven al instante.

Para detenerlo: `Ctrl+C`, o `docker compose down`.

> **Nota:** el contenedor usa su propio `node_modules`, así que el editor no ve las dependencias. Para quitar los errores de tipos en VS Code, ejecuta también `npm install` en local (no afecta a Docker).

### Comandos de utilidad
```bash
docker compose exec app npm run lint                              # ESLint
docker compose exec app sh -c "npm run build && npm run preview"  # build + preview en http://localhost:4173
```

Si agregas o cambias dependencias en `package.json`, reconstruye la imagen:

```bash
docker compose up --build --renew-anon-volumes
```

## Compilar (build estático)

```bash
docker build --target export --output dist .
```

El resultado en `dist/` incluye:

- `index.html` y los assets compilados en `assets/`
- `404.html` (copia de `index.html`), para que las rutas del lado del cliente funcionen en GitHub Pages

Para probar el build localmente, sirve `dist/` con cualquier servidor estático, por ejemplo:

```bash
docker run --rm -p 8080:80 -v "$(pwd)/dist:/usr/share/nginx/html:ro" nginx:alpine
```

Y abre <http://localhost:8080>.

## Despliegue en GitHub Pages

El despliegue es automático con GitHub Actions (`.github/workflows/deploy.yml`). Cada push a `main`:

1. Ejecuta `docker build --target export --output dist .`
2. Sube `dist/` como artefacto de Pages
3. Lo publica en <https://bassdevv.github.io>

También se puede lanzar a mano desde la pestaña **Actions → Deploy to GitHub Pages → Run workflow**.

**Configuración inicial (una sola vez):** en el repositorio, ve a **Settings → Pages → Source** y elige **GitHub Actions**.

## Estructura

```
├── .github/workflows/deploy.yml   # CI: build con Docker + deploy a Pages
├── public/                        # archivos copiados tal cual a dist/
├── src/                           # código fuente React + TS
├── Dockerfile                     # etapas: base, dev, build, export
├── docker-compose.yml             # entorno de desarrollo (puertos 5173 y 4173)
└── vite.config.ts                 # base '/' (sitio de usuario)
```

## Etapas del Dockerfile

| Etapa    | Uso                                                        |
|----------|------------------------------------------------------------|
| `base`   | Instala dependencias con `npm ci`                          |
| `dev`    | Servidor de Vite con hot reload (lo usa `docker compose`)  |
| `build`  | Compila (`tsc -b && vite build`) y crea `404.html`         |
| `export` | Imagen `scratch` que contiene solo `dist/`, para exportar  |
