# Next App

Modern React frontend SPA built with Next.js 15 and Tailwind CSS. Browse trending repositories on GitHub with filtering by programming language and time period.

## Prerequisites

- Node.js 20.0.0 or higher
- npm

## Installation

```bash
# Create local config
make init

# Install dependencies
make install

# Prepare runtime dirs
make setup
```

Or in one step:

```bash
make project
```

## Configuration

Environment variables are configured in `.env` (copy from `.env.example` via `make init`).

You can override:

- **NEXT_PUBLIC_BACKEND_URL** — Backend API URL (default: http://localhost:8080)

## Development

### DevServer

```bash
make dev
```

Then visit http://localhost:3000 in your browser.

### DevTasks

```bash
# Quality assurance (lint)
make qa

# Run ESLint check
make lint

# Build for production
make build

# Start production server
make start

# Clean cache and dependencies
make clean
```

## Demo

### Next
![](docs/next.png)

### Cursor
![](docs/cursor.png)

## Resources

- [Next.js](https://nextjs.org)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

## License

MIT
