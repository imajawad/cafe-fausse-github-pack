# Build stage
FROM node:20-alpine AS build
WORKDIR /app

# dependencies
COPY frontend/package.json ./
RUN npm install

# app sources
COPY frontend ./

# bake API base URL into the build
ARG VITE_API_BASE_URL=http://localhost:5000
RUN echo "VITE_API_BASE_URL=${VITE_API_BASE_URL}" > .env.production

# build static site
RUN npm run build

# Runtime stage: serve static files
FROM node:20-alpine
WORKDIR /app
RUN npm i -g serve
COPY --from=build /app/dist ./dist
EXPOSE 5173
CMD ["serve","-s","dist","-l","5173"]
