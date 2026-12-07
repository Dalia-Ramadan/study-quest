# Study Quest

A gamified study platform for university students: quests, XP, levels, streaks, achievements, a Pomodoro Focus Room, study-material upload, statistics, and full Arabic (RTL) / English (LTR) support.

Version 1 is a **front-end only** app (HTML, CSS, vanilla JavaScript). All data lives in your browser's LocalStorage. There is **no backend and no real AI** in this version.

## Run it on Windows with VS Code

1. Install [VS Code](https://code.visualstudio.com/).
2. Open VS Code → **Extensions** → install **Live Server** (by Ritwick Dey).
3. **File → Open Folder…** and choose the `study-quest` folder.
4. Right-click `index.html` → **Open with Live Server**. The app opens at `http://127.0.0.1:5500`.

Alternative (no extension): open a terminal in the folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

### Browser restrictions that matter

- **You must use a local server.** The app uses ES modules, which browsers block on `file://` URLs. Double-clicking `index.html` will show a broken app.
- **An internet connection is needed** for Google Fonts, Lucide icons, and (only when you upload a PDF or DOCX) the pdf.js and mammoth.js libraries from cdnjs.
- **LocalStorage is per address.** `http://127.0.0.1:5500` and `http://localhost:5500` have separate data. Stick to one. Private/incognito windows, or clearing site data, erase your progress. Use Settings → Reset demo data to start over.
- **File uploads** never leave your device. Everything is read in the browser. Maximum size is 5 MB.

## Pages

| Page | File |
|---|---|
| Landing | `index.html` |
| Onboarding (first run) | `onboarding.html` |
| Overview | `dashboard.html` |
| My Quests | `quests.html` |
| AI Quest Generator (demo) | `generator.html` |
| Study Materials | `materials.html` |
| Focus Room | `focus.html` |
| Achievements | `achievements.html` |
| Statistics | `statistics.html` |
| Settings | `settings.html` |

## Code structure

```
css/   main.css (tokens, layout) · components.css · pages.css · responsive.css
js/    storage.js        only module that touches LocalStorage (init, validate, update, reset)
       gamification.js   XP, levels, streaks (single source of truth; rewards are idempotent)
       quests.js         quest CRUD, filtering, completion pipeline, card rendering
       quest-generator.js rule-based demo generator + generateQuests() service seam
       achievements.js   declarative achievements, unlock checks
       timer.js          timestamp-based Pomodoro
       study-tools.js    automatic summary + fill-in-the-blank questions (no AI)
       ai.js, config.js  client for the optional AI server (API_BASE empty = AI off)
       materials.js      validation + client-side text extraction + analyze() seam
       statistics.js     derived statistics
       translations.js   all UI text (en + ar)
       navigation.js     sidebar / topbar shell
       app.js            page bootstrap, toasts, dialogs, notifications
       utils.js
```

Rules and values: Easy 20 XP, Medium 40, Hard 70, completed Pomodoro 15. XP needed to go from level L to L+1 is `100 + 50 × (L − 1)`.

## What is real and what is not

| Feature | Status in v1 |
|---|---|
| Quests, XP, levels, streaks, achievements, statistics, settings | Fully working (LocalStorage) |
| Pomodoro timer | Working; survives refresh and page changes |
| Daily Boss (3 steps, 120 XP once a day) and Zizo's look by level | Working (LocalStorage) |
| TXT / PDF / DOCX text extraction | Working in the browser (PDF/DOCX use CDN libraries) |
| Study tools: summary, flashcards, fill-in-the-blank exam (XP on pass) | Working, **automatic (not AI)**: frequency-based, runs in the browser |
| **Quest generator** | **Demo only.** Rule-based templates, not an AI |
| AI summaries and AI exams (Gemini free tier) | **Optional.** Needs the Cloudflare Worker in `worker/` deployed and `js/config.js` set; otherwise the buttons are hidden |
| Accounts, sync across devices | Not implemented |

## Adding a real AI backend later

Never put API keys in front-end code. Build a small Node.js/Express server that holds the key and exposes endpoints such as `POST /api/generate-quests` and `POST /api/analyze-material`. Then:

- replace the body of `generateQuests()` in `js/quest-generator.js` with a `fetch()` to your endpoint (the function already returns a Promise of quest objects);
- implement `analyze()` in `js/materials.js` the same way, sending the extracted text.

## Known limitations

See `PROJECT_STATUS.md` and `TESTING.md`.

## AI backend
The AI API lives in `worker/worker.js` (one file, Cloudflare Workers free plan, no card). See `worker/README.md` for deployment. The website works fully without it; AI buttons appear only after `API_BASE` is set. On the free Gemini tier Google may use submitted content to improve its products, so the website asks for consent before each session of AI use.
