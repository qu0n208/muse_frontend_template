# Node.js 24.24.0 LTS (2026-12 security release), pinned by digest so a
# moved tag cannot silently change the base image. Dependabot (docker
# ecosystem) proposes digest updates; review and merge them promptly.
FROM node:26.15.0-bookworm-slim@sha256:4a5807762790d6e489c993634938788d597859e636be4c5219f4f3690119ba2f

# Apply Debian security updates available at build time and install only
# the minimum tools needed for development.
RUN apt-get update \
  && apt-get upgrade -y \
  && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Pin npm to the version declared in package.json (packageManager),
# installed without running lifecycle scripts.
RUN npm install -g npm@11.21.3 --ignore-scripts \
  && npm cache clean --force

# Work as the non-root user; the host workspace is the only mount.
USER node
WORKDIR /workspaces/frontend-app-template
