# HRV production site (version 1)

Self-contained static site + Node server for production. Generated from the main repo; do not edit files here by hand.

## Build

From the monorepo root:

```bash
npm run ship:v1
```

This writes `dist/` and `deploy/` in this folder.

## Push to a separate git remote

Use this directory as the **root** of your deploy repository (e.g. the repo that feeds EC2 or Docker).

```bash
cd ship/v1
git init
git add .
git commit -m "Deploy v1"
git remote add origin <your-deploy-repo-url>
git push -u origin main
```

Updates after changes in the main project:

```bash
# from monorepo root
npm run ship:v1
cd ship/v1
git add .
git commit -m "Deploy v1"
git push
```

## Run locally

```bash
node deploy/server.mjs
```

Set `HRV_ORIGIN` to your public HTTPS origin (no trailing slash) in production.