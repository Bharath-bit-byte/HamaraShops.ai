# BUILD STAGE
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# API Gateway URL at build time (can also be overridden at runtime via VITE_API_BASE_URL)
ARG VITE_API_BASE_URL=http://localhost:8080/api/v1
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build

# RUNTIME STAGE
FROM nginx:alpine

WORKDIR /usr/share/nginx/html

# Copy built frontend assets
COPY --from=build /app/dist /usr/share/nginx/html

# Configure Nginx template for dynamic Cloud Run PORT substitution
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy runtime environment generator into official Nginx entrypoint hooks
COPY generate-env.sh /docker-entrypoint.d/40-generate-env.sh
RUN chmod +x /docker-entrypoint.d/40-generate-env.sh

# Cloud Run defaults to port 8080
ENV PORT=8080
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
