# World Live TV — Vercel version

This is the same World Live TV website, with the **new layout** — globe on the
left, countries/channels with flags in a list on the right, search at the top
of the list, and a **small player floating over the globe** that stays small
until you tap Expand / fullscreen. Tapping a channel never scrolls the page,
never closes your search, and never takes you off the list.

## Important, honest notes first

- **Accounts and favorites reset on Vercel.** Vercel's free serverless
  hosting has no permanent disk — the app can only write to a temporary
  folder (`/tmp/world-live-tv-data`). So a sign-up works, but accounts and
  favorites disappear when Vercel restarts the app. That is the same trial
  trade-off as SnapDeploy. It is fine for a trial, not for a finished product
  with real users.
- **Vercel Hobby (free) is for personal / non-commercial projects.** For a
  trial it is fine. If you later charge real money for Pro, Vercel may ask
  you to move to a paid plan. Do not turn on real Stripe payments on the free
  plan — this copy is in demo/test mode, like the SnapDeploy one.
- **No card is needed** for the Vercel Hobby free plan.
- This package does **not** touch your live SnapDeploy site. That site is
  still running the old files until its deploy limit resets. This is a
  separate copy, on a separate host.

## What is in this folder

- `public/index.html`, `public/app.js`, `public/styles.css`, `public/privacy.html` — the new frontend (copied from the standalone website)
- `server.js` — the same Express server, adapted for Vercel: it exports the
  app (`module.exports = app`) and only calls `app.listen()` when it is
  *not* running on Vercel, so `node server.js` still works on a computer
- `api/index.js` — a tiny Vercel entry point. Vercel only turns files under
  `api/` into server functions, so this file just loads `../server.js`
- `vercel.json` — one rewrite: anything that is not a file in `public/` goes
  to the Express app. Files in `public/` (the site itself) are served
  directly by Vercel, and the `/api/*` routes are handled by the same app,
  on the same web address — no extra setup needed
- `package.json` — Node 18+, dependencies: `express`, `bcryptjs`,
  `cookie-parser`, `stripe`

## How to put it live on Vercel (on your phone)

1. **Sign up at [vercel.com](https://vercel.com)** — tap "Sign Up" and choose
   **Continue with GitHub**. Sign in as **DarkAngelbnf**. Pick the **Hobby**
   plan (free, no card).
2. **Get these files into GitHub.** Easiest way: in your repo
   `DarkAngelbnf/world-live-tv-website`, you already have all 3 new frontend
   files committed. For Vercel, do one of these:
   - **Option A (simplest): use the same repo.** On Vercel tap **Add New →
     Project**, pick `DarkAngelbnf/world-live-tv-website`, and import it.
     Vercel will use the files already in that repo. *But* that repo does
     not have `vercel.json` / `api/index.js` yet — Vercel's zero-config
     detection usually still picks up an Express app, but if the deploy
     fails, use Option B.
   - **Option B (safest): upload this whole folder as a new repo.** Create a
     new public repo on GitHub, e.g. `world-live-tv-vercel`, and upload
     every file in this folder into it (same "uploading an existing file"
     steps as before — unzip first, upload the files, not the zip). Then
     import *that* repo on Vercel.
3. **Import the project on Vercel.** Tap **Add New → Project**, choose the
   repo, leave Framework Preset as it is, leave Build / Output settings
   alone.
4. **Add these environment variables** (Project → Settings → Environment
   Variables, or the box shown during import):
   - `SESSION_SECRET` = `77c59caf6e4c53d8068b6dd6f6f428faccd2afbf3338bf54c8cf196a0721d065`
   - `DATA_DIR` = `/tmp/world-live-tv-data`
   - `NODE_ENV` = `production`
   - `BASE_URL` — leave blank for the first deploy. After Vercel gives you
     your link (something like `world-live-tv-website.vercel.app`), you can
     add it here as `BASE_URL` and redeploy, but the site works without it.
   - Leave the Stripe and AdMob fields blank — the site runs in demo mode,
     with no charges, exactly like the SnapDeploy trial.
5. **Tap Deploy.** Wait for it to say "Congratulations" / give you the link.
6. **Open the link** Vercel gives you (it ends in `.vercel.app`). Check:
   globe on the left, country list on the right, tap a country, tap a
   channel — the small player should appear over the globe and the list
   should stay right where it was.

## If it does not work

- If Vercel says the deploy failed, check the deploy log for the error
  message and send Iggy a screenshot of it.
- If the page loads but channels do not, wait a minute and reload — the
  first visit wakes the server function up, like SnapDeploy's sleep.
- If sign-in works but your account disappears later, that is the
  `/tmp` reset explained above — it is expected on the free trial, not a
  bug in your site.

## Infrlo retry — the 1-tap fallback

Infrlo said "every server is full" at 00:46 on Dec 20. That was a full
server, not a problem with your code. Your GitHub repo already has all 3
new files (`index.html`, `app.js`, `styles.css`), so retrying Infrlo needs
no code change at all: open Infrlo, open your `world-live` app, and tap the
**Deploy** button again. If a server has room this time, it deploys the new
layout straight away. If it says full again, use Vercel above instead.
