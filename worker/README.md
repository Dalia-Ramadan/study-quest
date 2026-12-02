# Study Quest API on Cloudflare Workers (no card)

A single file, `worker.js`, with no dependencies, that gives the website AI summaries and AI exams while keeping the Gemini key secret. The code runs on Cloudflare, not on GitHub Pages; this folder is the copy you paste into Cloudflare and keep under version control.

Endpoints: `GET /api/health`, `POST /api/summarize`, `POST /api/exam`, `POST /api/chat` (Zizo chat: last 6 messages, 500 characters each, nothing stored).

## Deploy from the Cloudflare dashboard (no tools to install)
1. Create an account at https://dash.cloudflare.com (email only).
2. **Workers & Pages** → **Create** → **Create Worker** → name it `study-quest-api` → **Deploy** (the Hello World template).
3. Click **Edit code**, delete everything, paste the full content of `worker.js`, then **Deploy**.
4. Worker → **Settings** → **Variables and Secrets** → **Add**: type **Secret**, name `GEMINI_API_KEY`, value = your key from https://aistudio.google.com → **Deploy**. Never put the key in any file.
5. Open `https://study-quest-api.<your-subdomain>.workers.dev/api/health`. It must show `{"ok":true,"configured":true}`.
6. Put that base URL (no trailing slash) in `js/config.js` as `API_BASE`, then push to GitHub.

Menu names can differ slightly from this list; the idea is: create a Worker, paste the code, add the secret.

## Optional settings (same place, type Text)
`GEMINI_MODEL` (a model marked free in AI Studio), `ALLOWED_ORIGINS`, `DAILY_CAP` (default 300, summaries and exams), `CHAT_DAILY_CAP` (default 500, chat), `RATE_LIMIT_PER_MIN` (default 10).

## Limits to know
- Workers are not Node.js, so there is no Express here: plain `fetch` handlers only.
- Free plan: about 100,000 requests a day; past that Cloudflare answers with an error until midnight UTC and bills nothing (check the current limits page).
- The per-IP limit and the daily cap are kept in memory per running instance, so they are approximate. For one shared daily cap, create a **KV namespace** and bind it to the Worker with the variable name `LIMITS` (Settings → Bindings). The Gemini free tier has its own limits too; when they are hit the website falls back to the automatic tools.
