# Stage 1: Dependencies
FROM node:22-alpine AS deps

# ensure corepack is enabled and pnpm is available
RUN corepack enable && corepack prepare pnpm@latest --activate

# native build tools required for sharp on Alpine (musl)
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    libc6-compat

WORKDIR /app
COPY package.json pnpm-lock.yaml ./

# approve native build scripts non-interactively and install
RUN pnpm install --frozen-lockfile --approve-builds

# Stage 2: Build
FROM node:22-alpine AS builder
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

# Stage 3: Production (run with `next start`)
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# create non-root user
RUN addgroup --system --gid 1001 officesync && \
    adduser --system --uid 1001 osclient

# copy build artifacts and runtime deps from builder
COPY --from=builder /app/public ./public
COPY --from=builder --chown=osclient:officesync /app/.next ./.next
COPY --from=builder --chown=osclient:officesync /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER osclient

EXPOSE 3001
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# start Next.js in production mode
CMD ["node_modules/.bin/next", "start", "-p", "3001"]
