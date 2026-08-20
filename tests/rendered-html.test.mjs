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
  assert.match(html, /memory-event\.webp/);
  assert.match(html, /memory-walk\.mp4/);
  assert.match(html, /memory-ride\.mp4/);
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
  assert.match(page, /prefers-reduced-motion|navigation-hint/);
});
