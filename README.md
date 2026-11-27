# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Fullstack Connection

This frontend talks to the FastAPI backend in:

```text
../laplacelab-fortune-backend/fortune-telling-backend
```

Frontend runtime variables:

```env
NUXT_PUBLIC_FORTUNE_API_BASE=http://localhost:8000
NUXT_PUBLIC_FORTUNE_RAG_VARIANT=hybrid
NUXT_PUBLIC_FORTUNE_ENABLE_MEMORY=true
```

Backend endpoints used by the app:

```text
POST /almanac/query
GET  /answer-book/get-answer
POST /answer-book/query
POST /tarot/query
POST /palm-line/query
```

Streaming responses are newline-delimited JSON. The frontend handles `conversation`, `rag_references`, `out_img`, and `response` events.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start Qdrant for vector RAG:

```bash
cd ../laplacelab-fortune-backend/fortune-telling-backend
docker compose up -d mysql qdrant
uv run python -m rag.ingest --app all --recreate
```

Start the backend:

```bash
cd ../laplacelab-fortune-backend/fortune-telling-backend
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
