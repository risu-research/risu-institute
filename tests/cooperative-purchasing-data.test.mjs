import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("Cooperative purchasing data record uses published counts and documented roster comparison",async()=>{
  const page=await readFile(new URL("../public/data/index.html",import.meta.url),"utf8");
  const section=page.slice(page.indexOf('<section class="data-section wrap" id="cooperative-purchasing"'),page.indexOf("</main>"));
  assert.ok(section.startsWith('<section class="data-section wrap" id="cooperative-purchasing"'));
  for(const value of ["189,324","142","64","541","4,782","4,095","623","1,645","34 legal readings","26 captured sources","5,054","1,519","Alaska (2)","Arkansas (2)","Avive Solutions, Inc.","Stryker Sales, LLC","Heartstream US, LLC","Zoll Medical Corp.","state_participation","inspect_roster_pairs","Original source PDFs are not included","custom dataset terms","14567337","10.7910/DVN/OBCNBN","Version 1.0"]) assert.ok(section.includes(value),value);
  assert.doesNotMatch(section,/peer.reviewed|Harvard approved/i);
  const records=[...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const record=records.find(x=>x.identifier==="10.7910/DVN/OBCNBN");
  assert.equal(record["@type"],"Dataset");
  assert.equal(record.version,"1.0");
  assert.equal(record.datePublished,"2026-12-21");
  assert.equal(record.url,"https://doi.org/10.7910/DVN/OBCNBN");
  assert.equal(records.filter(x=>x.identifier==="10.7910/DVN/OBCNBN").length,1);
});
