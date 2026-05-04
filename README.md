# Scroll Showcase

This repository is a pnpm monorepo containing multiple packages, including:

- `artifacts/portfolio` — the React portfolio app
- `artifacts/mockup-sandbox` — a React mockup sandbox app
- `artifacts/api-server` — a Node/Express API server
- `lib/*` — shared libraries used by the apps

## Prerequisites

- Node.js 24+ installed
- `corepack` available with Node.js
- Git Bash or another POSIX shell available on Windows so pnpm lifecycle scripts can run
- `pnpm` is preferred, but `corepack pnpm` works without a global pnpm install

## Install dependencies

Open a shell in the repository root and run:

```bash
cd c:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
corepack pnpm install
```

If you are on Windows and `sh` is not available, make sure Git Bash is installed and accessible.

## Run the portfolio app

The portfolio app requires environment variables for `PORT` and `BASE_PATH`.

### PowerShell

```powershell
cd C:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
$env:PORT = "4173"
$env:BASE_PATH = "/"
corepack pnpm --filter @workspace/portfolio dev
```

### Command Prompt

```cmd
cd /d C:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
set PORT=4173
set BASE_PATH=/ 
corepack pnpm --filter @workspace/portfolio dev
```

The portfolio app should start on:

- `http://localhost:4173/`

## Run the mockup sandbox app

```bash
cd c:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
corepack pnpm --filter @workspace/mockup-sandbox dev
```

## Run the API server

```bash
cd c:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
corepack pnpm --filter @workspace/api-server dev
```

## Notes

- If you have a global `pnpm` installation, you may replace `corepack pnpm` with `pnpm`.
- The portfolio app entrypoint is `artifacts/portfolio/src/main.tsx`.
- The Vite config for the portfolio app is `artifacts/portfolio/vite.config.ts` and requires the environment variables shown above.

## Publish to GitHub

1. Create a new repository on GitHub.
2. In the repo root, run:

```bash
cd c:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

3. Push future changes with:

```bash
git add .
git commit -m "Update portfolio"
git push
```

## Deploy to Netlify

### Option 1: Deploy directly from GitHub

1. Push the repo to GitHub.
2. Open Netlify and create a new site from GitHub.
3. Select the repository and use these settings:

- Base directory: `artifacts/portfolio`
- Build command: `corepack pnpm build`
- Publish directory: `dist/public`

4. Add these environment variables in Netlify site settings:

- `PORT=4173`
- `BASE_PATH=/`
- `NODE_ENV=production`

5. Deploy the site.

### Option 2: Deploy using Netlify CLI

1. Install Netlify CLI if needed:

```bash
npm install -g netlify-cli
```

2. Build the portfolio app locally:

```bash
cd c:\Users\ADMIN\Downloads\portfolio\Scroll-Showcase
corepack pnpm --filter @workspace/portfolio build
```

3. Deploy the generated folder:

```bash
cd artifacts/portfolio
tn deploy --dir=dist/public --prod
```

4. If requested, set environment variables in the Netlify dashboard:

- `PORT=4173`
- `BASE_PATH=/`
- `NODE_ENV=production`

## Netlify notes

- The portfolio app is built from `artifacts/portfolio`.
- The published output is in `artifacts/portfolio/dist/public`.
- Netlify must know the environment variables because Vite reads `PORT` and `BASE_PATH` during build.
