# ---- base: dependencias ----
FROM node:22-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# ---- dev: servidor con hot reload ----
FROM base AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---- build: genera dist/ estático ----
FROM base AS build
COPY . .
RUN npm run build && cp dist/index.html dist/404.html

# ---- export: solo los archivos estáticos ----
FROM scratch AS export
COPY --from=build /app/dist /
