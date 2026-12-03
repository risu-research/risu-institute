import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicRoot = join(root, "public");
const readPublic = (path) => readFile(join(publicRoot, path), "utf8");

const overviewPath = "work/bounded-agent-closure/index.html";
const overviewUrl = "https://risuinstitute.org/work/bounded-agent-closure/";
const noteUrl = "/research/technical-notes/2026-01/";
const inspectorUrl = "/tools/agent-closure-inspector/";
const repositoryUrl = "https://github.com/risu-research/bounded-agent-closure";

test("Bounded Agent Closure has a website-first conceptual overview", async () => {
  const work = await readPublic("work/index.html");
  const page = await readPublic(overviewPath);

  assert.equal(work.split('href="/work/bounded-agent-closure/"').length - 1, 2);
  assert.ok(work.includes('<h3><a href="/work/bounded-agent-closure/">Bounded Agent Closure</a></h3>'));

  for (const expected of [
    `<link rel="canonical" href="${overviewUrl}">`,
    "Core idea",
    "Which consequences belong to the retiring agent?",
    "Required end states",
    "Evidence required for closure",
    "Confirmation across scans",
    "Verification results",
    "The eight boundary cases",
    "Using the Inspector",
    "Scope and evidence contracts",
    "Frozen record",
    "Research and source record",
    "Related RISU research",
    "External references",
    "/research/#bigdata-2026-clawback",
    "10.5281/zenodo.24523052",
    "https://arxiv.org/abs/2609.21284",
    "RISU_AGENT_CLOSURE_V0",
    "CLOSED within RISU_AGENT_CLOSURE_V0 and the declared source contracts.",
    "C2 Transitive Zombie",
    "C5 Successor Transfer",
    "C6 Missing Coverage",
    "C7 False Success",
    "C8 Fixed-Point Wind-Down",
    "MONOTONIC_BARRIER",
    "BOUNDED_LAG",
    "UNBOUNDED",
    "75 tests · 75 passed · 0 failed on Node.js 22",
    "a46456f028cd3dd1d386111b1faab890a26ae5e9",
    "07325dd1304cc3fe1acd86ce50596161581a1cdb",
    "10.5281/zenodo.22005109",
    "10.5281/zenodo.22005419",
    noteUrl,
    inspectorUrl,
    "/tools/agent-closure-inspector/evaluator-provenance.json",
    "browser-targeted build from the frozen v0.3 verifier",
    "without upload to RISU or persistence by the Inspector",
    "no server-side evidence-evaluation endpoint",
    repositoryUrl,
  ]) assert.ok(page.includes(expected), expected);

  assert.match(page, /new-business authority is blocked/iu);
  assert.match(page, /action report is metadata/iu);
  assert.match(page, /object may remain active/iu);
  assert.match(page, /Missing evidence produces uncertainty/iu);
  assert.match(page, /final two consecutive scans/iu);
  assert.match(page, /at least its declared visibility lag/iu);
  assert.match(page, /starts at the evidence-bundle boundary/iu);
  assert.match(page, /authentication of the underlying observations remains a source responsibility/iu);
  assert.match(page, /class="bac-research"/u);
  assert.doesNotMatch(page, /class="callout"/u);
  assert.equal((page.match(/<tr><th scope="row">C[1-8] /g)||[]).length, 8);
  const css = await readPublic("assets/style.css");
  assert.match(css, /\.callout \{[^}]*border:0;[^}]*\}/u);
  assert.match(css, /\.bac-research \.prose h2:first-child \{ margin-top:0; \}/u);
  for (const path of ["tools/negative-result-warrant/inspector.css","tools/negative-result-warrant/inspector-refresh.css"]) {
    const toolCss = await readPublic(path);
    assert.doesNotMatch(toolCss, /\.trust-note\s*\{[^}]*border-left/iu);
  }

  for (const label of [">Research</a>", ">Publications</a>", ">Tools</a>", ">About</a>"]) {
    assert.ok(page.includes(label), label);
  }

  assert.doesNotMatch(page, /\binvolv(?:e|es|ed|ing|ement)\b/iu);
  assert.equal(page.includes("\u2014"), false, "Bounded Agent Closure overview contains an em dash");
});

test("Bounded Agent Closure overview is registered in the sitemap exactly once", async () => {
  const sitemap = await readPublic("sitemap.xml");
  assert.equal(sitemap.split(`<loc>${overviewUrl}</loc>`).length - 1, 1);
});
