# WebhookGuard — Lite (zero-cost launch)

Accept USDC payments in Node.js/AI-agent apps without double-crediting anyone:
HMAC-verified webhooks, SQLite idempotency (`credited → applied`), 45% of net
revenue auto-funding an LLM token budget with a hard daily cap, plus a
fund-aware orchestrator that pauses when money runs out. Zero dependencies.

**Price: $19 launch (reg. $39), one-time, paid in USDC.**
This folder is a static landing page — no server, no VPS needed to start selling.
The full kit (`webhookguard-kit.zip`) is delivered after payment.

![Demo](demo.svg)

> Demo data is `TEST_MODE` simulation. No real revenue is claimed here.

## Sell it with $0 infrastructure

Pick one payment mode in [`config.js`](config.js):

- **A. External checkout** — set `CRYPTO_CHECKOUT_URL` to your USDC checkout link.
- **B. Manual** — set `MANUAL_PAYMENT.PUBLIC_ADDRESS` (public receiving address
  only, never a private key) + `CONTACT`. Buyers send 19 USDC on Base, send you
  the tx hash, you verify on-chain and email the `.zip` by hand.
  Checklist: [`MANUAL_DELIVERY.md`](MANUAL_DELIVERY.md).

Until one is configured, the buy button stays disabled — the page takes no money.

### Host free on GitHub Pages
1. Create a repo and push **the contents of this folder** as the repo root
   (GitHub Pages only publishes repo root or `/docs`).
2. Repo → Settings → Pages → Deploy from branch → `main` / `/ (root)`.
3. Your landing is live at `https://<user>.github.io/<repo>/`.

### Host free on Cloudflare Pages
1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
2. Build command: *(none)*. Build output directory: `launch-zero-cost`
   (or `/` if this folder is the repo root).
3. Deploy. Add a custom domain later if you want.

## What's in the full kit
- `services/billing-worker/` — webhook endpoint, SQLite ledger, LiteLLM-compatible budget sync, Telegram alerts
- `services/orchestrator/` — wakes your agent only when funds allow; `PAUSED` when broke
- 9 automated tests + signed-webhook simulator
- Dockerfile/compose + cloud deploy guide (for later, when sales justify a VPS)

## Honest limits
- Manual mode = manual delivery; verify amount, token, recipient, and that the
  tx hash wasn't already used for a previous order.
- Generic HMAC-SHA256 webhook adapter included; mapping your provider takes ~15 min.
- No custody, no private keys, no seed phrases anywhere in the code.

Questions / purchase inquiries: https://github.com/phuongvtfct33099-a11y/webhookguard/issues

License: use in your own projects (commercial OK); don't resell the kit itself.
