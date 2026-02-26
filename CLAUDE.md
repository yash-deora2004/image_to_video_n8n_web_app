# CLAUDE.md — Image-to-Video Web App

## Project Overview
Single-purpose web app that converts images to video using an n8n workflow backend.
- **Frontend**: Next.js 14 (App Router) + React + Tailwind CSS
- **Backend**: n8n workflow exposed via webhook URL (no custom API server)
- **Deploy**: GitHub → Vercel (auto-deploy on push to `main`)

## File Structure
```
/
├── CLAUDE.md
├── .env.local              # local env vars (git-ignored)
├── .env.example            # committed template
├── .gitignore
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── public/
└── src/
    ├── app/
    │   ├── layout.tsx          # root layout
    │   ├── page.tsx            # main upload UI
    │   ├── globals.css         # Tailwind directives + global styles
    │   └── api/
    │       └── convert/
    │           └── route.ts    # proxy route → calls n8n webhook
    ├── components/
    │   ├── UploadForm.tsx      # image upload + submit
    │   ├── VideoPreview.tsx    # video result display + download
    │   └── StatusIndicator.tsx # processing/loading/error states
    ├── lib/
    │   └── n8n.ts              # n8n webhook client (all fetch logic)
    └── types/
        └── index.ts            # shared TypeScript interfaces
```

## Environment Variables
```
N8N_WEBHOOK_URL=            # n8n webhook trigger URL for the conversion workflow
N8N_WEBHOOK_SECRET=         # (optional) shared secret for webhook auth
NEXT_PUBLIC_MAX_FILE_SIZE=  # max upload size in MB (default: 10)
```
Set in `.env.local` for dev. Set in Vercel dashboard for production.

## Architecture
```
User uploads image
  → Next.js API route (/api/convert)
    → POST to N8N_WEBHOOK_URL
      → n8n processes image → generates video
    ← n8n returns video URL or binary
  ← API route returns result to client
→ VideoPreview renders video
```
The API route acts as a proxy — the webhook URL stays server-side only.

## Available Tools
| Tool | Purpose |
|------|---------|
| **n8n MCP** | View/edit workflows, inspect nodes and configs |
| **GitHub MCP** | Push code, manage repo |
| **n8n skill** | Workflow design and optimization |
| **Front-end designer skill** | UI/UX design assistance |

## Development Phases
1. **n8n Workflow** — Build/optimize the workflow: webhook trigger, accept image input, return video output. Use n8n MCP to inspect and modify.
2. **Next.js Frontend** — Scaffold app, build upload UI, wire API route to n8n, display video result.
3. **Push to GitHub** — Commit and push to `main`.
4. **Deploy to Vercel** — Connect repo, set env vars, confirm auto-deploy.

## Conventions
- TypeScript strict mode for all files
- App Router only (no `pages/` directory)
- Tailwind CSS only (no CSS modules, no styled-components)
- Server-side n8n calls only — never expose webhook URLs to the browser
- Minimal dependencies — this is a lean, single-purpose app
- PascalCase for components, camelCase for utilities, kebab-case for route dirs

## Quick Commands
```bash
# Bootstrap (run once from project root)
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias

# Development
npm run dev          # localhost:3000
npm run build        # production build — run before deploy to catch errors
```
