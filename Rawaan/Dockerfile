# Stage 1: Build client and server
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package manifests
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/

# Install dependencies for compilation
RUN npm ci

# Copy full source trees
COPY client/ ./client/
COPY server/ ./server/

# Build static client bundle and compiled server
RUN npm --workspace=client run build
RUN npm --workspace=server run build

# Stage 2: Minimal Production Runtime
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Copy manifests and install production-only dependencies
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/

RUN npm ci --omit=dev

# Copy compiled production artifacts
COPY --from=builder /app/client/dist ./client/dist
COPY --from=builder /app/server/dist ./server/dist

# Expose standard Cloud Run port
EXPOSE 8080

# Launch server
CMD ["node", "server/dist/index.js"]
