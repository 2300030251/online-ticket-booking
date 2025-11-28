# Multi-stage Dockerfile for Create React App
# Build stage
FROM node:18-alpine AS build
WORKDIR /app

# install deps
COPY package.json package-lock.json ./
RUN npm ci --production=false

# copy sources and build
COPY . .
RUN npm run build

# Production image
FROM nginx:stable-alpine
LABEL org.opencontainers.image.source="https://github.com/2300030251/onlinebookingpassify"

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy build output
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
