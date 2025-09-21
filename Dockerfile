FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy client and server package.json files
COPY client/package.json client/package-lock.json ./client/
COPY server/package.json server/package-lock.json ./server/

# Install dependencies for both client and server
RUN cd client && npm install
RUN cd server && npm install

# Copy the rest of the client and server files
COPY client ./client
COPY server ./server

# Build the client application
RUN cd client && npm run build

# Production image
FROM node:22-alpine AS production

# Set working directory
WORKDIR /app

# Copy built client from build stage
COPY --from=build /app/client/build ./client/build

# Copy server files
COPY --from=build /app/server ./server

# Set environment variables
ENV NODE_ENV=production
ENV PORT=5000

# Expose the port the app runs on
EXPOSE 5000

# Start the server
CMD ["node", "server/src/index.ts"]