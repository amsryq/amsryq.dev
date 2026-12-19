# Build static client assets
FROM oven/bun:1.5.0 AS builder

WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# Serve via lightweight web server
FROM caddy:latest
COPY --from=builder /app/dist/client /usr/share/caddy
EXPOSE 80
CMD ["caddy", "file-server", "--root", "/usr/share/caddy", "--listen", ":80"]
