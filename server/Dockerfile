# Use official lightweight Node.js 22 Alpine image as the runtime base
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Set production environment so Express disables dev-only error details
ENV NODE_ENV=production

# Copy dependency manifests first so Docker can cache npm ci if code changes
COPY --chown=node:node package*.json ./

# Install only production dependencies cleanly from package-lock.json
RUN npm ci --omit=dev

# Copy the remaining application source code with non-root ownership
COPY --chown=node:node . .

# Run as the built-in unprivileged 'node' user for better container security
USER node

# Document that the Express server listens on port 3000
EXPOSE 3000

# Start the Express server directly with node (avoids npm signal-handling overhead)
CMD ["node", "server.js"]
