# Imagen base: Node 24 sobre Alpine Linux (ligera)
FROM node:24-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Primero solo los manifiestos, para aprovechar la caché de capas:
# si solo cambia el código, no se reinstalan las dependencias
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Código de la aplicación
COPY src ./src

ENV NODE_ENV=production
EXPOSE 3000

# Ejecutar sin privilegios de root
USER node

# Forma exec: node recibe SIGTERM directamente al detener el contenedor
CMD ["node", "src/index.js"]
