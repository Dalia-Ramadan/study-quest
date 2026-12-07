# Testing — Study Quest

## What was actually run (automated, Node.js)
- Quest XP (easy/medium/hard = 20/40/70), no duplicate rewards, level thresholds, streak start, stale-streak display.
- First Quest and Quest Hunter achievements; achievement and level-up notifications stored.
- Timer: start, pause, resume, 15 XP once per focus session, no XP for breaks, automatic break switch.
- Statistics maths (completion rate, study hours, weekly minutes).
- Upload validation (type, size, empty) and real TXT reading.
- Generator output (count, unique titles).
- Corrupted LocalStorage recovery.
- Every HTML link and asset path resolves; every i18n key used exists in both languages; all JS and inline page scripts pass a syntax check.

## NOT run (no browser was available)
Visual layout, RTL rendering, responsive behavior, drag-and-drop, PDF/DOCX extraction with real files, animations, and real timer waiting. Please go through the checklist below.

## Manual checklist
Mark each item after trying it. Test in **English and Arabic**.

**Landing / onboarding**
- [ ] Landing buttons work; "Explore Features" scrolls
- [ ] Empty onboarding shows validation errors; valid submit goes to the dashboard
- [ ] Choosing "Phone distractions" adds a Digital Detox quest

**Dashboard / quests**
- [ ] Greeting, date, stats, weekly chart show real data
- [ ] Completing a quest: toast, XP, topbar bar update; second click impossible
- [ ] Level-up toast and badge pulse after enough XP
- [ ] My Quests: each filter, each sort, expandable steps, empty state

**Generator**
- [ ] Demo label visible; empty subject is rejected
- [ ] Generating twice for the same input gives different results; quests appear in My Quests

**Materials**
- [ ] Drag-and-drop and click-to-choose; keyboard (Enter/Space) opens the picker
- [ ] `.txt`, `.pdf`, `.docx` extract text; `.exe` and >5 MB files show errors; scanned PDF shows "no text"
- [ ] Remove works; AI notice is visible

**Focus Room**
- [ ] Start, pause, resume, reset, mode tabs; ring fills as time passes
- [ ] Refresh mid-session keeps the countdown
- [ ] Finished focus session gives +15 XP once; daily totals update

**Study tools (Materials page)**
- [ ] Upload a text-heavy `.txt` (at least 8 sentences): Summary, Flashcards and Exam buttons appear
- [ ] Summary shows 3-5 sentences from your file; Flashcards flip/next/previous; Exam needs all answers, marks right/wrong
- [ ] Passing (60%+) gives 5 XP per correct answer once; retry gives no extra XP
- [ ] A very short file shows "too short" instead of fake output; old uploads ask to be re-uploaded
- [ ] Same in Arabic with an Arabic file

**AI tools (only after the server is deployed and API_BASE is set)**
- [ ] `<worker-url>/api/health` shows configured:true
- [ ] AI summary and AI exam buttons appear; a consent dialog shows once
- [ ] AI summary returns bullets; AI exam returns 4-option questions and gives XP once per material like the automatic exam
- [ ] With the server stopped or limits reached, a warning appears and the automatic version is shown
- [ ] Browser DevTools > Network: no API key anywhere in requests or JS files

**Zizo chat (needs the Worker with /api/chat)**
- [ ] Click Zizo: a consent dialog appears once, then a chat panel opens with a first tip
- [ ] Ask a study question in English and in Arabic: the answer comes back in the same language and stays short
- [ ] Ask something unrelated (e.g. politics): Zizo steers back to studying
- [ ] Esc or the × closes the panel; reload clears the conversation
- [ ] With the Worker unreachable, an error message appears in the chat instead of breaking the page
- [ ] With `API_BASE` empty, clicking Zizo shows the rule-based tips again

**Achievements / statistics / settings**
- [ ] Locked/unlocked states update; bell shows notification list and clears the dot
- [ ] Statistics change after activity and match what you did
- [ ] Settings save; language change persists; toast preference works; reset asks for confirmation

**Layout**
- [ ] Arabic: sidebar on the right, text right-aligned, icons and forms mirrored
- [ ] Phone width (≈375px): sidebar opens from the menu button and closes with the dark area or Esc; nothing overflows
- [ ] Keyboard Tab order and visible focus on all controls

**Zizo as app guide**
- [ ] Ask "فين الإنجازات؟" / "where can I upload a file?": Zizo explains briefly and shows a button for the right page
- [ ] The button opens the page; no buttons appear for pages that do not exist
- [ ] Ask a general question (e.g. "what is the capital of France?"): a short answer, then a gentle offer to get back to studying

**Zizo chat memory**
- [ ] Chat with Zizo, open another page from the sidebar: the chat is still open with the same messages
- [ ] Close the chat with x, go to another page: it stays closed, and reopening shows the earlier messages
- [ ] "New chat" clears it; closing the browser tab and reopening the site starts empty
- [ ] Settings > Reset data also clears the chat

**Daily Boss and Zizo's look**
- [ ] Dashboard shows a Boss card with 3 steps; the Defeat button stays disabled until all are ticked
- [ ] Ticking steps lowers the HP bar; refresh keeps the ticks; defeating gives +120 XP once and the card turns green
- [ ] Next day (or after changing the date) a new boss appears; Achievements shows Boss Slayer / Boss Master
- [ ] Zizo shows a scarf from level 3, a cape from level 6, a crown and glow from level 10; the level-up screen says "Zizo got a new look!" only when the look changes
- [ ] Boss text follows the language (Arabic/English)
