# Multi-stage: build the Vite/React SPA, then serve the static output via
# nginx. Non-root end to end (nginxinc/nginx-unprivileged listens on 8080
# as uid 101 by default), matching the rest of the InfraWatch stack's
# pod-hardening baseline (see infrawatch-observe/CLAUDE.md).
FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# alpine-slim, not the plain -alpine tag: confirmed via a real Trivy scan
# that -alpine (both nginxinc's and the official nginx image) carries ~33
# HIGH/CRITICAL CVEs in optional image-processing libs (libpng/libxml2/
# libexpat) this static-file server never uses -- the slim variant drops
# those and scanned completely clean. Pinned by digest for reproducibility
# since "alpine-slim" itself is a floating tag.
FROM nginxinc/nginx-unprivileged:alpine-slim@sha256:ff4671e70f4f903721c5eacce1373d3e5d21b3d5f6fb03982154aabd084ed32e
COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
