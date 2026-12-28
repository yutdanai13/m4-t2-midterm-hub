# M.4 Study Hub (ติวสอบกลางภาค ม.4 เทอม 2)

Mobile-first Thai Grade 10 (ม.4 เทอม 2) exam review web app built with **Vite + React 19 + lucide-react**.

- **Live Production URL:** https://m4-study-hub-t2.netlify.app
- **Netlify Site ID:** `ffd8d5c6-2e05-4820-9a46-4bb0f27375f3` (account: `legion49i7700@gmail.com`)

## Curriculum Coverage
**9 Subjects • 32 Topics • 129 Lessons • 161 Interactive Labs (32 Main + 129 Inline Lesson Labs) • 96 Quiz Sets • 480 Questions**
1. คณิตพื้นฐาน (`src/data/mathBasic.js`) — 2 บท
2. คณิตเพิ่มเติม (`src/data/math.js`) — 4 บท
3. วิทย์ชีวภาพ (พื้นฐาน สสวท. ม.4) (`src/data/bioBasic.js`) — 5 บท
4. ฟิสิกส์ (`src/data/physics.js` + `extraTopics.js`) — 4 บท
5. เคมี (`src/data/chemistry.js`) — 3 บท
6. ชีววิทยา (เพิ่มเติม) (`src/data/biology.js` + `extraTopics.js`) — 3 บท
7. ภาษาอังกฤษ (`src/data/english.js` + `extraTopics.js`) — 4 บท
8. ภาษาไทย (`src/data/thai.js` + `thaiComm.js` + `extraTopics.js`) — 4 บท
9. สังคมศึกษา (`src/data/social.js` + `extraTopics.js`) — 3 บท

## Key Architecture & Design Constraints (for Remote Agents)
- **Liquid Glass UI (`src/components/GlassSheet.jsx`, `src/styles.css`):**
  - Default transparency `70%` (`glassLevel` 0–100%), 4 backdrop tints (`aurora`, `rose`, `mint`, `royal`), and `liteMode` performance switch.
  - **Performance rule:** Keep `backdrop-filter: blur()` ONLY on the 3 floating bars (`.top-bar`, `.mode-tabs`, `.ios-tab-bar`) and `.glass-sheet`. Do **not** add per-card `backdrop-filter` or persistent `will-change` on `<main>` (causes mobile scroll jank).
  - **Mobile scroll rule:** Never set `overflow-x: hidden` + `overscroll-behavior-y: contain` on both `html` and `body`, or `contain: strict` on `.liquid-bg` — it locks vertical touch scroll on mobile browsers. Keep `html { overflow-y: auto; overflow-x: clip; }` and `body { overflow-x: clip; touch-action: pan-y; }`.
- **iOS 26 Tab Bar (`src/components/IosTabBar.jsx`):** Monochrome inactive icons, vivid active icon, zero-React-rerender `requestAnimationFrame` press-hold-drag glass lens.
- **Navigation & Scroll Restoration (`src/App.jsx`):** Directional `push`/`pop` transitions; preserves `window.scrollY` when returning to Hub or Subject via `useLayoutEffect`.
- **Labs (`src/components/labs/LabRenderer.jsx` & `src/components/labs/lessonLabs/LessonLabRenderer.jsx`):** 32 Main Topic Labs in a lazy chunk + 129 Inline Lesson Labs split into 9 per-subject lazy chunks mounted only when a lesson opens. SVG animations use `<g style={{ transform: 'translate(...) scale(...)' }}>` with spring easing `cubic-bezier(0.34, 1.56, 0.64, 1)`.

## Scripts
```bash
npm install
npm run dev
npm run build
```

## Deploy Notes
- Connect this GitHub repo directly to Netlify site `m4-study-hub-t2` (`ffd8d5c6-2e05-4820-9a46-4bb0f27375f3`) for automatic Git CD on push to `main`, or deploy via Netlify MCP (`deploy-site`).
- `.netlify/` is gitignored and must never be committed.
