# ---- Stage 1: Build the React + Vite static bundle ----
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package manifests first to leverage Docker layer caching for dependencies
COPY package*.json ./

# Install all dependencies (including devDependencies like Vite/Tailwind needed for build)
RUN npm ci

# Copy the frontend source code
COPY . .

# Accept Vite build-time arguments (baked into the static JS bundle during npm run build)
ARG VITE_BACKEND_URL
ARG VITE_CLERK_PUBLISHABLE_KEY
ARG VITE_CURRENCY

# Expose build arguments as environment variables so Vite can read import.meta.env.VITE_*
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL
ENV VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY
ENV VITE_CURRENCY=$VITE_CURRENCY

# Compile the production static files into /app/dist
RUN npm run build

# ---- Stage 2: Serve static files with lightweight Nginx ----
FROM nginx:alpine

# Copy custom Nginx SPA routing, gzip, and cache configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy only the compiled static assets from Stage 1 (excludes Node.js and source files)
COPY --from=builder /app/dist /usr/share/nginx/html

# Nginx listens on port 80 inside the container
EXPOSE 80
