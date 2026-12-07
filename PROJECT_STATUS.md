# PROJECT_STATUS — Study Quest

## Current phase
Phase 6 — COMPLETE (delivered). All phases done. Remaining: manual browser testing by the owner (see TESTING.md). Logic unit-tested in Node; inline scripts syntax-checked; UI not yet browser-tested.

## Completed phases
- Phase 1 (architecture, navigation, data model, design system, feature scope)
- Phase 2 (foundation)
- Phase 5 (integration audit, notification center)
- Phase 6 (README, TESTING.md, ZIP)
- Phase 4 (materials, focus room, statistics, settings)
- Phase 3 (landing, onboarding, dashboard, quests, generator, XP/levels, achievements)

## Remaining phases
2 Foundation · 3 Core App · 4 Study Features · 5 Integration · 6 Testing & Delivery

## Files created
- css/main.css, components.css, pages.css, responsive.css
- js/utils.js, storage.js, gamification.js (levels only), translations.js, navigation.js, app.js
- js/timer.js, js/statistics.js, js/materials.js, materials.html, focus.html, statistics.html, settings.html
- js/achievements.js, js/quests.js, js/quest-generator.js
- index.html, achievements.html, onboarding.html, quests.html, generator.html; dashboard.html now real

## Files modified
- PROJECT_STATUS.md

## Implemented features
- Shared shell (sidebar + topbar), collapsible on <=900px, keyboard/Escape close
- AR/EN switch with RTL/LTR (persisted); translation helpers t()/applyI18n()
- Storage init/validate/update/reset with corruption fallback
- Onboarding (validated, seeds starter quests), dashboard from real state, quest list with filters/sorting/details, rule-based demo generator, XP/levels/streak, achievement checks
- Landing page (hero, how it works, features, CTA, particles) and achievements page (locked/unlocked)
- Materials: drag/drop + picker, validation (type, 5 MB, empty), real TXT/PDF/DOCX text extraction, remove; AI step clearly marked unavailable
- Focus Room: 25/5/15 Pomodoro, pause/resume/reset, mode switch, 15 XP once per session, daily totals
- Statistics from saved data; Settings (profile, prefs, language, toast pref, confirmed reset)
- Notification center (bell): achievements and level-ups stored, dialog list, unread dot
- Toast + confirm dialog helpers; level formula + topbar XP bar

## Known issues
- PDF/DOCX extraction uses cdnjs libraries (pdf.js 3.11.174, mammoth 1.6.0): written but NOT tested with real files; needs internet. Scanned PDFs return no text (reported as error). Only 100 pages of a PDF are read.
- Focus timer: a session that ends while you are on another page is completed (XP awarded) at the next page load, not at the exact end time. No ambient sound.
- Materials store only a 1200-char preview + word count (LocalStorage size limit).
- Settings: only the dark theme exists (checkbox shown disabled).
- Level-up = badge pulse + toast (no full-screen celebration).
- Not yet run in a browser. Sidebar links to pages not built yet (404 until Phase 3-4).
- Onboarding route guard deferred to Phase 3.
- Landing-page particles deferred to Phase 3.

## Next steps
1. Run the TESTING.md checklist in a real browser and report bugs.
2. Optional: ambient sounds, light theme, backend + AI (see README).

## (old) Next steps
Phase 2: folder structure, CSS tokens + base styles, shared layout injection (sidebar + topbar),
i18n (AR/EN + RTL/LTR), storage module with defaults/validation/reset.

## Important architecture decisions

### Modules (plain ES modules, `<script type="module">`)
- `storage.js`   — ONLY file touching localStorage. Key `studyquest:v1` (single JSON object). init, get, set, update(fn), validate/migrate, reset. Corrupted data -> fall back to defaults.
- `utils.js`     — date helpers (local-date keys `YYYY-MM-DD`), id generator, escapeHTML, DOM helpers.
- `translations.js` — `{ ar: {...}, en: {...} }`, dotted keys; `t(key, vars)`; elements use `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`. Language + `dir` set on `<html>` at load.
- `app.js`       — page bootstrap: init storage, apply language/theme, render shared layout, route guard (no onboarding -> redirect to onboarding), toasts, confirm dialog.
- `navigation.js` — renders sidebar/topbar into `#app-shell`, active link, mobile collapse, language switcher.
- `user.js`      — profile + onboarding + preferences.
- `gamification.js` — SINGLE source of truth for XP, levels, streaks. `awardXP(source, amount, refId)`; dedupes by `refId` (no duplicate rewards). Level formula: XP to next level = 100 + 50*(level-1)  (cumulative via loop). Emits events.
- `quests.js`    — CRUD, filter/sort, complete (calls gamification, achievements, stats).
- `quest-generator.js` — rule-based templates (subject x goal x time x difficulty x type), no repeats within a batch. Clearly labelled DEMO. `generator-service.js` interface `generateQuests(input) -> Promise<Quest[]>` so a backend `/api/generate` can replace it later.
- `materials.js` — upload validation (PDF/TXT/DOCX, max 5 MB), real TXT reading via FileReader; PDF via pdf.js and DOCX via mammoth.js (CDN, loaded lazily); `processor` interface for future AI. Never shows analysis of unextracted text. v1 output: extracted-text preview + stats; summaries/flashcards/quiz marked "requires AI backend".
- `timer.js`     — timestamp-based (stores `endsAt`, not tick counts) so it survives refresh/navigation; 25/5/15; XP 15 once per session id.
- `achievements.js` — declarative list `{id, icon, condition(state)}`, checked after every state change; toast on unlock.
- `statistics.js` — derives everything from saved data (quest completion log, focus log). Charts: lightweight inline SVG/CSS (no chart library).

### Data model (inside `studyquest:v1`)
```
{ version, profile:{name,major,goals,studyMinutes,challenges[],onboarded},
  prefs:{difficulty,language,theme,notifications:{...}},
  progress:{xp,level,streak,longestStreak,lastActiveDate},
  quests:[{id,title,description,steps[],category,difficulty,durationMin,xp,status,
           source('demo'|'generator'),createdAt,completedAt}],
  focusSessions:[{id,mode,startedAt,completedAt,minutes,xpAwarded}],
  xpLog:[{refId,source,amount,date}],
  achievements:{[id]:{unlockedAt}},
  materials:[{id,name,type,size,status,textPreview,addedAt}],
  notifications:[{id,key,vars,date,read}],
  timerState:{mode,endsAt,remainingMs,running,sessionId} }
```
Study hours = sum of completed quest durations + focus minutes.

### Navigation / page flow
`index.html` (landing) -> `onboarding.html` (first run only) -> `dashboard.html`.
Shared shell on all app pages: topbar (logo, level + XP bar, notifications, language, profile) + sidebar (Overview, My Quests, AI Quest Generator, Study Materials, Focus Room, Achievements, Statistics, Settings). Landing CTA goes to onboarding if new, dashboard if onboarded. Added file: `onboarding.html`.

### Design system
Tokens as CSS variables: bg `#0a0d1a`, surface `#12172b`, card `#1a2038`, primary `#7c5cff`, lavender `#b9a8ff`, magic-blue `#5cc8ff`, success `#4ade80`, warning `#fbbf24`, error `#e5736e`. Fonts: Cairo (AR + Latin) + Cinzel for fantasy headings (English only). Icons: Lucide via CDN. Logical CSS properties (`margin-inline-start`, etc.) for RTL. Glass cards, soft glow, subtle canvas particles (respect `prefers-reduced-motion`).

### Functional in v1 vs. future
- Fully functional: everything except AI. Generator is rule-based (demo label), TXT/PDF/DOCX text extraction (client-side), timer, XP/levels/streaks/achievements, stats, i18n, settings/reset.
- Needs backend/AI later: real quest generation, summaries/flashcards/quizzes from materials, auth, sync. API keys only on server (Node/Express).
- Note: ES modules require a server (VS Code Live Server), not `file://`.

## Update v1.1
- Added mascot (js/mascot.js): original character inspired by a toy figure; tip bubble widget on app pages (rule-based tips, NOT an AI chatbot); hero on landing.
- Level-up is now a full-screen celebration (confetti + mascot), respects prefers-reduced-motion.
- Fixed: quests stored with both languages (tr.en / tr.ar) so the UI never mixes languages; old quests created before this update keep their original language.
- Fixed: Arabic day plurals (يوم واحد / يومان / 5 أيام / 12 يومًا).
- Planned: Node/Express backend (chatbot, summaries, exam generator), daily boss quest, mascot evolution by level.

## Update v1.2
- Study tools on the Materials page (js/study-tools.js): automatic summary, flashcards, fill-in-the-blank exam. NOT AI (frequency-based). Exam pass (>=60%) = 5 XP per correct answer, once per material (xpLog refId exam:<id>).
- Materials now store up to 30,000 chars of text in LocalStorage (needed for the tools); older uploads must be re-uploaded.
- Quality limits: works best on text with full sentences; PDFs with odd line breaks or tables give weaker questions; Arabic has no stemming so word forms count separately.
- Next: launch, then backend (free-tier provider chain: Gemini/Groq/OpenRouter with fallback to these tools) and Zizo chat.

## Update v1.3
- Added optional AI backend (server/): Express + Gemini free tier, endpoints summarize/exam, validation, CORS/origin check, per-IP rate limit, daily cap. Backend logic tested with 29 automated checks against a MOCKED Gemini API; NOT tested against the real Gemini API (no key available while building). Default model id may need changing to a free model from AI Studio.
- Website: js/config.js (API_BASE empty = AI off), js/ai.js, AI buttons on Materials with consent dialog and fallback to the automatic tools.
- Next: Zizo chat endpoint, optional second provider as fallback.

## Update v1.4
- Added worker/worker.js: the same AI API as a single-file Cloudflare Worker (no dependencies, free plan, no card). Render asked the owner for a card, so Workers is the recommended host. 35 automated checks pass against a MOCKED Gemini API (same style as server/); not tested on real Cloudflare or real Gemini.
- Limits: per-IP limit and daily cap are per-instance in memory unless a KV namespace named LIMITS is bound.

## Update v1.5
- Removed server/ (Express/Render version). Render asked for a payment card; the Cloudflare Worker in worker/ is the only AI backend now.

## Update v1.6
- Zizo chat: POST /api/chat on the Worker (persona + study-only rules, 6 messages x 500 chars, 500 output tokens, separate CHAT_DAILY_CAP) and a chat panel in js/mascot.js (one-time consent aiChatConsent, history kept in memory only, AI text rendered with textContent). Worker: 35 + 18 automated checks against a MOCKED Gemini; chat UI tested in jsdom. NOT tested against real Gemini or in a real browser.
- IMPORTANT: worker/worker.js must be pasted into Cloudflare again and deployed for chat to work.

## Update v1.6.1
- Chat: output limit raised 500 -> 1024 tokens (a thinking model can use the budget and return no text), 'blocked' error code, finishReason logged on empty answers, and the chat now shows the error code for unexpected errors (e.g. '(empty_answer)'). Paste worker.js into Cloudflare again.
- v1.6.2: Worker retries once with a doubled output budget when Gemini returns no text because it hit MAX_TOKENS; chat prompt now says how to answer mixed-language messages. Paste worker.js into Cloudflare again.
- v1.6.3: Worker retries once (after 0.8 s) when Gemini answers with a 5xx (e.g. 503 overloaded). Paste worker.js into Cloudflare again.
- v1.7: Zizo answers general questions briefly and acts as an app guide (page list in the Worker system prompt; reply tokens [[go:page]] become buttons for whitelisted pages only, built with createElement/textContent). Paste worker.js into Cloudflare again.
- v1.8: Zizo chat now lives in sessionStorage (key sq:chat): kept across page changes, restored open/closed state, cleared when the tab closes or on 'New chat' / data reset. Worker merges consecutive same-role messages. Paste worker.js into Cloudflare again.

## Update v2.0
- Daily Boss (js/boss.js): one boss per day (deterministic by date), 3 steps with an HP bar, 120 XP once per day (xpLog refId boss:<date>), achievements Boss Slayer (1) and Boss Master (5). Zizo evolves by level (scarf 3, cape 6, crown+glow 10); level-up screen announces a new look (prefs.zizoTier). Worker guide updated (8 achievements, boss): paste worker.js into Cloudflare again.
