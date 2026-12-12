import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read=p=>readFile(new URL("../public/"+p,import.meta.url),"utf8");
test("EHB and RISU Probe have linked dataset and beta records", async()=>{
  const [data,tools]=await Promise.all(["data/index.html","tools/index.html"].map(read));
  const ehb=data.match(/<section class="data-section wrap" id="evidence-handoff-benchmark"[\s\S]*?<\/section>/)?.[0];
  const probe=tools.match(/<article class="rv-other-card" id="risu-probe-evidence"[\s\S]*?<\/article>/)?.[0];
  assert.ok(ehb); assert.ok(probe);
  for(const value of ["157","361","13","10.7910/DVN/VYY0XH","14510959","14510960","14510961","14510962","/tools/#risu-probe-evidence"]) assert.ok(ehb.includes(value),value);
  for(const value of ["Beta 0.2.0b1","Linux","Python 3.13","https://github.com/risu-research/risu-probe/releases/tag/evidence-v0.2.0b1","/data/#evidence-handoff-benchmark"]) assert.ok(probe.includes(value),value);
  const record=[...data.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x.identifier==="10.7910/DVN/VYY0XH");
  assert.equal(record.version,"1.0"); assert.equal(record.datePublished,"2026-12-08"); assert.equal(record.distribution.length,2);
  assert.doesNotMatch(ehb+probe,/Moon(?: Hwan)? Lee|peer.reviewed|production.ready|\b(?:examine|preserve|concern|offer)\b/i);
});
