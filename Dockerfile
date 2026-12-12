# Build static client assets
FROM node:latest AS builder

# Install the pnpm version pinned in package.json directly.
# Corepack is intentionally not used: the Corepack bundled with older Node
# releases ships a stale keyring and fails pnpm signature verification.
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN npm install -g pnpm@11.17.0

WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

# Serve via lightweight web server
FROM caddy:latest
COPY --from=builder /app/dist/client /usr/share/caddy
EXPOSE 80
CMD ["caddy", "file-server", "--root", "/usr/share/caddy", "--listen", ":80"]
