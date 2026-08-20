import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Thailand introduction", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Thailand — Một hành trình, ngàn nhịp sống/i);
  assert.match(html, /Một hành trình/);
  assert.match(html, /Ngàn nhịp sống/);
  assert.match(html, /journey-01-room\.webp/);
  assert.match(html, /journey-12-classroom-focus\.webp/);
  assert.match(html, /journey-18-activity\.mp4/);
  assert.match(html, /journey-24-river-night\.mp4/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Starter Project/i);
});

test("keeps all three languages and accessible controls in the slide source", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /type Language = "vi" \| "th" \| "en"/);
  assert.match(page, /Tiếng Việt/);
  assert.match(page, /ภาษาไทย/);
  assert.match(page, /English/);
  assert.match(page, /aria-pressed/);
  assert.match(page, /requestFullscreen/);
  assert.match(page, /autoPlay muted loop playsInline/);
  assert.match(page, /gallery-viewer/);
  assert.match(page, /gallery-page-controls/);
  assert.doesNotMatch(page, /className="gallery-meta"/);
  assert.doesNotMatch(page, /className="tile-(?:shade|label|open)"/);
  assert.doesNotMatch(page, /className="viewer-caption"/);
  assert.match(page, /setSelectedIndex/);
  assert.match(page, /onTouchStart/);
  assert.match(page, /handleDeckTouchStart/);
  assert.match(page, /handleDeckTouchEnd/);
  assert.match(page, /mobile-deck-nav/);
  assert.match(page, /Swipe sideways to change slides/);
  assert.equal((page.match(/\{mobileDeckNav\}/g) ?? []).length, 4);
  assert.match(page, /selectedIndex === null && mobileDeckNav/);
  assert.equal((page.match(/src: "\/images\/journey-\d{2}[^"]+\.(?:webp|mp4)"/g) ?? []).length, 24);
  assert.match(page, /TransitionPhase = "idle" \| "enter" \| "hold" \| "exit"/);
  assert.match(page, /prefers-reduced-motion|navigation-hint/);
});

test("includes the complete interactive O-U-C-A reflection on slide two", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /Observe/);
  assert.match(page, /Understand/);
  assert.match(page, /Connect/);
  assert.match(page, /Apply/);
  assert.match(page, /cycling straight into oncoming traffic/);
  assert.match(page, /Empathy needs/);
  assert.match(page, /professional or technical abilities/);
  assert.match(page, /stay in the “right lane”/);
  assert.match(page, /memory-ride\.mp4/);
  assert.match(page, /aria-current/);
  assert.match(page, /activeStage/);
  assert.match(page, /Quan sát/);
  assert.match(page, /Thấu hiểu/);
  assert.match(page, /Một phản xạ quen thuộc/);
  assert.match(page, /สังเกต/);
  assert.match(page, /ความเห็นอกเห็นใจ/);
  assert.match(page, /กำแพงภาษา/);
  assert.match(page, /storyCopy: Record<Language, StoryCopy>/);
  assert.match(page, /storyStages: Record<Language, StoryStage\[\]>/);
  assert.match(page, /story-language-switcher/);
  assert.match(page, /document\.documentElement\.lang = htmlLanguage\[language\]/);
});

test("includes the multilingual active-listening reflection on slide three", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /accentStages: Record<Language, StoryStage\[\]>/);
  assert.match(page, /accentCopy: Record<Language, AccentCopy>/);
  assert.match(page, /different accents and intonations/);
  assert.match(page, /cross-border teamwork/);
  assert.match(page, /30 minutes each week/);
  assert.match(page, /multinational IT teams/);
  assert.match(page, /Cùng ngôn ngữ/);
  assert.match(page, /kỹ năng giao tiếp có thể quan trọng/);
  assert.match(page, /ภาษาเดียวกัน/);
  assert.match(page, /ทีมไอทีข้ามชาติ/);
  assert.match(page, /journey-10-classroom\.webp/);
  assert.match(page, /journey-02-team-talk\.webp/);
  assert.match(page, /sound-wave/);
  assert.match(page, /goToSlide\(3\)/);
  assert.match(page, /currentSlide === 3/);
});

test("includes the multilingual TBL and UMT port proposal on slide four", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /tblStages: Record<Language, StoryStage\[\]>/);
  assert.match(page, /tblCopy: Record<Language, TblCopy>/);
  assert.match(page, /Planet → People → Profit/);
  assert.match(page, /all 17 Sustainable Development Goals/);
  assert.match(page, /UMT Student Club/);
  assert.match(page, /waste management app/);
  assert.match(page, /Hành tinh → Con người → Lợi nhuận/);
  assert.match(page, /Câu lạc bộ Sinh viên UMT/);
  assert.match(page, /โลก → ผู้คน → ผลกำไร/);
  assert.match(page, /ชมรมนักศึกษา UMT/);
  assert.match(page, /tbl-planet-people-profit\.webp/);
  assert.match(page, /umt-port-logistics\.webp/);
  assert.match(page, /currentSlide === 4/);
  assert.match(page, /goToSlide\(4\)/);
});

test("includes a complete multilingual closing slide", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /endCopy: Record<Language, EndCopy>/);
  assert.match(page, /Hành trình khép lại/);
  assert.match(page, /การเดินทางจบลง/);
  assert.match(page, /The trip ends/);
  assert.match(page, /end-lessons/);
  assert.match(page, /end-collage/);
  assert.equal((page.match(/end-photo end-photo-(?:one|two|three|four|five|six|seven|eight)/g) ?? []).length, 8);
  assert.match(page, /journey-18-activity-poster\.webp/);
  assert.match(page, /journey-14-van-team\.webp/);
  assert.match(page, /REPLAY THE JOURNEY/);
  assert.match(page, /currentSlide === 5/);
  assert.match(page, /goToSlide\(5\)/);
});

test("gives the listening and sustainability chapters distinct desktop art directions", async () => {
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(styles, /Desktop art directions/);
  assert.match(styles, /Slide 03 becomes a full-screen listening studio/);
  assert.match(styles, /\.accent-visual \{ position: absolute; inset: 0;/);
  assert.match(styles, /Slide 04 becomes a port field report/);
  assert.match(styles, /\.tbl-port-image \{ position: absolute; inset: 0;/);
  assert.match(styles, /\.tbl-model-image \{ position: absolute; top: 12%; right: 5%;/);
  assert.match(styles, /\.tbl-model-image img \{ object-fit: contain !important;/);
  assert.match(styles, /\.tbl-model-image figcaption \{ display: none;/);
});

test("provides a native Next.js build path for Vercel", async () => {
  const [packageJson, vercelJson] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
  ]);
  const packageConfig = JSON.parse(packageJson);
  const vercelConfig = JSON.parse(vercelJson);
  assert.equal(packageConfig.scripts["build:vercel"], "next build");
  assert.equal(packageConfig.dependencies.next, "16.3.1");
  assert.equal(vercelConfig.framework, "nextjs");
  assert.equal(vercelConfig.buildCommand, "npm run build:vercel");
  assert.equal("outputDirectory" in vercelConfig, false);
});

test("uses language-aware typography guards for translated slide copy", async () => {
  const [page, styles] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.equal((page.match(/data-language=\{language\}/g) ?? []).length, 5);
  assert.match(styles, /accent-slide\[data-language="vi"\]/);
  assert.match(styles, /accent-slide\[data-language="th"\]/);
  assert.match(styles, /story-slide\[data-language="vi"\]/);
  assert.match(styles, /tbl-slide\[data-language="vi"\]/);
  assert.match(styles, /tbl-slide\[data-language="th"\]/);
  assert.match(styles, /end-slide\[data-language="vi"\]/);
  assert.match(styles, /end-slide\[data-language="th"\]/);
  assert.match(styles, /intro-slide\[data-language="en"\] \.slide-copy \{[^}]*width: calc\(36% - clamp\(36px, 7\.2vw, 128px\)\)/s);
  assert.match(styles, /intro-slide\[data-language="en"\] \.slide-copy h1 \{[^}]*max-width: 100%[^}]*font-size: clamp\(44px, 3\.65vw, 68px\)/s);
  assert.match(styles, /intro-slide\[data-language="th"\]/);
  assert.match(styles, /\.accent-stage-content \{[^}]*align-content: start/s);
  assert.match(styles, /text-wrap: balance/);
  assert.match(styles, /overflow-wrap: anywhere/);
  assert.match(styles, /Readability and touch navigation refinements/);
  assert.match(styles, /\.mobile-deck-nav button \{[^}]*min-height: 48px/s);
  assert.match(styles, /font-size: clamp\(15px,3\.9vw,17px\)/);
  assert.match(styles, /overflow-y: auto; overscroll-behavior: contain/);
  assert.match(styles, /Mobile presentation system: contextual controls and collision-free layouts/);
  assert.match(styles, /\.accent-slide \.mobile-deck-nav \{[^}]*--mobile-nav-accent: var\(--signal-bright\)/s);
  assert.match(styles, /\.tbl-slide \.mobile-deck-nav \{[^}]*--mobile-nav-accent: var\(--tbl-ochre\)/s);
  assert.match(styles, /grid-template-columns: repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(styles, /\.intro-slide \.slide-copy \{[^}]*position: relative[^}]*grid-row: 2/s);
  assert.match(styles, /\.story-panel,[\s\S]*padding: 24px 20px calc\(106px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(styles, /\.transition-curtain\.idle \{ visibility: hidden; \}/);
  assert.match(styles, /\.presentation-shell \{ overflow-x: clip; overflow-y: visible; \}/);
});
