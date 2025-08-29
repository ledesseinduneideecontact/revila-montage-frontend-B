# Frontend Dockerfile pour Railway
FROM node:18-alpine AS builder

WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste de l'application
COPY . .

# Build de production
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}
RUN npm run build

# Stage de production avec serveur statique Node
FROM node:18-alpine

WORKDIR /app

# Installer un serveur statique
RUN npm install -g serve

# Copier les fichiers buildés
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]