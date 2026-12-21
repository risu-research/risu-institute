import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicRoot = join(root, "public");

test("every research entry title is a primary navigation link", async () => {
  const page = await readFile(join(publicRoot, "work/index.html"), "utf8");
  const entries = [...page.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/gu)].map(m=>m[0]);

  const expectedTitleLinks = [
    ["Consequence Closure", "/work/consequence-closure/"],
    ["Reliance Before Closure", "/work/reliance-before-closure/"],
    ["Bounded Agent Closure", "/work/bounded-agent-closure/"],
    ["Native++ v0.2", "/work/native-plus/"],
    ["ClosureProbe", "/work/closureprobe/"],
    ["Negative Result Warrant", "/work/negative-result-warrant/"],
    ["Projection Assurance", "/work/projection-assurance/"],
    ["OpenAPI to MCP error details", "/work/problem-semantics/"],
    ["HTTP methods and MCP tool annotations", "/work/http-mcp-method-inference/"],
    ["Appeal link relation", "/rels/appeal"],
  ];

  for (const [title, href] of expectedTitleLinks) {
    assert.equal(entries.filter(entry=>entry.includes(`<h3><a href="${href}">${title}</a></h3>`)).length,1,title);
  }

  assert.match(page, /<link rel="stylesheet" href="\/assets\/style\.css\?v=[^"]+"/);
});

test("research ledger labels keep their own line box at responsive widths", async () => {
  const css = await readFile(join(publicRoot, "assets/research-ledger.css"), "utf8");

  for (const expected of [
    ".research-entry > div",
    "min-width: 0",
    ".research-entry .entry-label",
    "margin: 0 0 9px",
    "line-height: 1.45",
    "overflow-wrap: anywhere",
    ".research-entry h3",
    "margin: 0 0 10px",
    ".research-entry h3 a:focus-visible",
  ]) assert.ok(css.includes(expected), expected);

  assert.equal(css.includes("margin: -5px"), false);
});
