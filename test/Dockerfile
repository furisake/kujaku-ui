FROM node:24-bookworm

ENV CI=true
WORKDIR /work

COPY package.json package-lock.json ./
RUN npm ci

COPY LICENSE astro.config.mjs components.json tsconfig.json ./
COPY docs/ ./docs/
COPY public/ ./public/
COPY scripts/ ./scripts/
COPY src/ ./src/
RUN npm run build

COPY test/test.sh ./test.sh
CMD ["bash", "./test.sh"]
