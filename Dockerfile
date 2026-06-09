# syntax=docker/dockerfile:1

ARG NODE_VERSION=20-alpine
ARG NGINX_VERSION=stable-alpine

# build stage
FROM node:${NODE_VERSION} as build-stage
WORKDIR /app

# Copy package files first for better layer caching
COPY frontend/package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# Copy source code and build
COPY frontend/ .
RUN npm run build

# production stage
FROM nginx:${NGINX_VERSION} as production-stage

# Add non-root user for security
RUN addgroup -g 1001 -S nginx-group && \
    adduser -S nginx-user -u 1001 -G nginx-group

# Copy built assets and nginx config
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set proper permissions
RUN chown -R nginx-user:nginx-group /usr/share/nginx/html && \
    chown -R nginx-user:nginx-group /var/cache/nginx && \
    chown -R nginx-user:nginx-group /var/log/nginx && \
    chown -R nginx-user:nginx-group /etc/nginx/conf.d && \
    touch /var/run/nginx.pid && \
    chown -R nginx-user:nginx-group /var/run/nginx.pid

USER nginx-user

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
