FROM node:24-bookworm-slim

# 開発に必要な最小限のツールのみ
RUN apt-get update \
  && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# 非rootユーザー（node）で作業する
USER node
WORKDIR /workspaces/frontend-app-template
