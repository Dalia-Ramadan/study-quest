# Study Quest API (optional)

Small Express server that calls Google Gemini so the website can offer **AI summaries and AI exams** without exposing any API key.

Endpoints: `GET /api/health`, `POST /api/summarize` `{text}`, `POST /api/exam` `{text, count}`.

## Get a key (free tier)
1. Open https://aistudio.google.com and use **Get API key**.
2. Pick a model marked as free in AI Studio and use its id as `GEMINI_MODEL` (the default may be outdated, models change often).
3. Never paste the key into the website code, chat, or GitHub.

## Run locally
```
cd server
npm install
copy .env.example .env      (Windows)   # then edit .env and add your key
npm run dev
```
Then open `http://localhost:3000/api/health`. In `js/config.js` set `API_BASE = 'http://localhost:3000'` and run the site with Live Server.

## Deploy on Render
1. New → **Web Service** → connect the GitHub repo.
2. **Root Directory**: `server` · **Build**: `npm install` · **Start**: `npm start`.
3. Environment variables: `GEMINI_API_KEY` (required), `GEMINI_MODEL`, optionally `ALLOWED_ORIGINS`, `DAILY_CAP`.
4. Copy the service URL into `js/config.js` (`API_BASE`) and push.
5. Check `<your-url>/api/health` returns `{"ok":true,"configured":true}`.

Free instances usually sleep after a while without traffic, so the first request can be slow. Check Render's current plan details.

## Safety built in
Key only in environment variables · CORS and origin check (only your site) · 10 requests/min per IP · global daily cap (`DAILY_CAP`, default 300) · 100 KB body limit · text capped at 15,000 chars · material wrapped as data and the model told never to follow instructions inside it · model output validated before it reaches the site · study text is never logged.

## Errors the website understands
`rate_limited`, `daily_cap`, `not_configured`, `model_not_found`, `bad_model_output`, `provider_error`, `too_short`. On any failure the website falls back to the automatic tools.
