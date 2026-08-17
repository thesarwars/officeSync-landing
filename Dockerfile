# Stage 1: Dependencies
FROM node:22-alpine AS deps

# ensure corepack is enabled and pnpm is available
RUN corepack enable && corepack prepare pnpm@latest --activate

# native build tools required for packages with native addons (sharp, etc.)
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    build-base \
    vips-dev \
    fftw-dev \
    pkgconfig \
    libc6-compat

WORKDIR /app
COPY package.json pnpm-lock.yaml ./

# approve native build scripts non-interactively and install
ENV PNPM_ALLOW_BUILD_SCRIPTS=true
RUN pnpm install --frozen-lockfile --approve-builds

# Stage 2: Build
FROM node:22-alpine AS builder
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# The app host the pricing CTAs point at. NEXT_PUBLIC_* values are inlined by `next build`,
# so this has to be present in THIS stage — passing it only at `docker run` is too late, and
# the image ends up frozen with whatever was set here. docker-compose.yml already forwards it
# as a build arg; without the ARG below that arg was silently dropped and every build fell
# back to the stage URL hardcoded in components/Home/Pricing.tsx.
ARG NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL

RUN pnpm build

# Stage 3: Production (run with `next start`)
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# create non-root user
RUN addgroup --system --gid 1001 officesync && \
    adduser --system --uid 1001 --ingroup officesync osclient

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
