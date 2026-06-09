# syntax=docker/dockerfile:1.7

# ---------- build stage ----------
FROM node:20-alpine AS build-stage
WORKDIR /app

# Skip husky during CI/Docker builds
ENV HUSKY=0 \
    CI=true \
    NODE_ENV=development

COPY frontend/package*.json ./
RUN npm ci --no-audit --no-fund

COPY frontend/ ./
RUN npm run build

# ---------- production stage ----------
FROM nginx:stable-alpine AS production-stage

# Drop default config and copy our own
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build-stage /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
