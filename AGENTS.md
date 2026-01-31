# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project

- Web application
- Node.js >= 20.0.0
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## Commands

### Setup
```bash
make init        # Copy .env.example → .env
make project     # npm install + setup
```

### Development
```bash
make dev         # Start Next.js dev server at localhost:3000
```

### Quality Assurance
```bash
make qa          # Run lint
make lint        # ESLint check
```

### Build & Preview
```bash
make build       # next build
make start       # next start (production server)
```

## Architecture

```
├── app/
│   ├── api/trending/       # API routes
│   │   └── route.ts        # Trending repos endpoint
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page (file-based routing)
├── lib/
│   ├── types.ts            # TypeScript types
│   └── useGitHubTrends.ts  # Custom React hook
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── .env.example            # Example env (copy to .env via make init)
└── package.json            # Dependencies and scripts
```

## Configuration

- **Environment**: `NEXT_PUBLIC_BACKEND_URL` — Backend API URL (default: http://localhost:8080)
- **Global styles**: `app/globals.css`
- **Layout**: `app/layout.tsx`
- **Pages**: `app/` (App Router)
