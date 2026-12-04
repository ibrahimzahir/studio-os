# Studio OS — VPS Automated CI/CD & Pinterest Auto-Publish Setup

## 1. One-time VPS deploy right now (fixes `/products/str-welcome-guide` 404 immediately)

SSH into your Hostinger VPS and run:

```bash
cd /srv/studio-os   # or /opt/studio-os
git fetch origin main && git reset --hard origin/main
bash scripts/deploy.sh "$(git rev-parse origin/main)"
bash scripts/smoke.sh "https://studio.ibrahimzahir.com"
```

## 2. One-time self-hosted GitHub Actions runner (enables hands-free CI/CD)

The VPS has UFW inbound-locked behind Cloudflare Tunnel, so GitHub-hosted runners cannot SSH in. Register a dedicated self-hosted runner on the VPS (it dials **out** to GitHub — zero open ports, zero SSH secrets):

1. Open **GitHub → `ibrahimzahir/studio-os` → Settings → Actions → Runners → New self-hosted runner (Linux x64)** and copy the one-time `--token`.
2. On the VPS (as your non-root deploy user in the `docker` group):
   ```bash
   mkdir -p ~/actions-runner-studio-os && cd ~/actions-runner-studio-os
   # download & extract the runner tarball shown on the GitHub page, then:
   ./config.sh \
     --url https://github.com/ibrahimzahir/studio-os \
     --token <ONE_TIME_TOKEN> \
     --labels studio-os \
     --name studio-os-vps \
     --unattended
   sudo ./svc.sh install
   sudo ./svc.sh start
   ```
3. Enable automatic deploys on every green push to `main`:
   ```bash
   gh variable set DEPLOYMENT_ENABLED --body true --repo ibrahimzahir/studio-os
   ```

From then on:
- Every push to `main` runs **CI** (gitleaks secret scan, Postgres migrations + restricted role tests, lint, typecheck, Vitest, Next.js build, `pnpm audit --prod --audit-level high`).
- Once CI passes, **Deploy (Automated & Gated)** automatically runs `scripts/deploy.sh` on the VPS (pre-migration `pg_dump`, Prisma migrate, zero-secret container rollout, loopback + public HTTPS smoke tests, automatic rollback on failure).

## 3. Pinterest Auto-Publishing (RSS + Dynamic 1000×1500 Pin Renderer)

- **RSS feed:** `https://studio.ibrahimzahir.com/rss.xml` (optional `?board=Detailing` or `?board=Airbnb` filter for board-specific feeds).
- **Schedule:** `src/features/marketing/pinterest-feed.ts` holds 36 approved pins (8 custom R2 artwork pins + 28 scheduled auto-pins at 2/day from Dec 4 – Dec 17, 2026).
- **Dynamic pin images:** Any pin without an `r2Key` automatically serves a unique `1000×1500` PNG from `GET /pins/feed/<id>.png`.
- **Pinterest Business Settings → Bulk create → Auto-publish:**
  - Connect `https://studio.ibrahimzahir.com/rss.xml?board=Detailing` → **Mobile Detailing Business Pricing & Calculators** board.
  - Connect `https://studio.ibrahimzahir.com/rss.xml?board=Airbnb` → **Short-Term Rental & Airbnb Host Welcome Books** board.
  - *(Or connect unfiltered `https://studio.ibrahimzahir.com/rss.xml` to a single general board.)*
  - Pinterest polls RSS automatically on its own schedule (up to 24 hours).
