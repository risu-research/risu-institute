import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read=p=>readFile(new URL("../public/"+p,import.meta.url),"utf8");
test("institutional public pages use white canvas, visible publication groups and plain-language introductions",async()=>{
 const [css,home,work,pubs,about,tools,data]=await Promise.all(["assets/style.css","index.html","work/index.html","research/index.html","about/index.html","tools/index.html","data/index.html"].map(read));
 assert.match(css,/--canvas: #ffffff;/);
 for(const page of [home,work,pubs,about,tools,data]) assert.match(page,/<link rel="stylesheet" href="\/assets\/style\.css\?v=[^"]+">/);
 assert.match(home,/Software, evidence and public institutions/);
 assert.match(css,/--accent: #173d69;/);
 assert.match(home,/<figure class="home-hero-visual">/);
 assert.match(home,/Colo_state_capitol\.jpg/);
 assert.match(data,/Colo_state_capitol\.jpg/);
 assert.match(home,/Colorado State Capitol, Changlc/);
 assert.match(data,/Changlc \/ Wikimedia Commons/);
 assert.match(home,/yale-national-processing-map\.svg/);
 assert.match(home,/Where can countries choose to process AI data locally/);
 const articles=[...home.matchAll(/<article class="update-entry[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(m=>m[1]);
 assert.ok(articles.length>=8,"Existing research news must remain available");
 for(const a of articles) assert.match(a,/<div class="update-copy">\s*<time\b[^>]*>[^<]*<\/time>\s*<div class="update-main">/);
 assert.match(css,/\.research-updates \.updates-list \{ align-items:start; \}/);
 for(const a of articles){assert.equal((a.match(/<h3>/g)||[]).length,1);assert.equal((a.match(/<\/h3>/g)||[]).length,1);assert.equal((a.match(/<p\b/g)||[]).length,(a.match(/<\/p>/g)||[]).length);}
 for(const href of ["/data/#cooperative-purchasing","/research/#ssr-2026","/research/#bigdata-2026-clawback","/data/#colorado","/research/conference-papers/siai-2026-110/","/research/presentations/yale-global-justice-2026/","/research/conference-papers/bibm-2026-p283/","/research/#inciscos-2026-81"]){
  assert.equal(articles.filter(a=>a.includes(`<h3><a href="${href}">`)).length,1,href);
 }
 const groups=[...pubs.matchAll(/<h2 class="publication-group-title"[^>]*>([^<]+)<\/h2>/g)].map(m=>m[1]);
 for(const group of ["Conference papers","Conference presentations","RISU Technical Notes","Research data"]) assert.equal(groups.filter(x=>x===group).length,1,group);
 const rows=[...pubs.matchAll(/<article class="publication-row"[^>]*>([\s\S]*?)<\/article>/g)].map(m=>m[1]);
 assert.ok(rows.length>=16,"Existing publication records must remain available");
 for(const row of rows){assert.match(row,/<h3>\s*\S[\s\S]*?<\/h3>/);assert.match(row,/<div class="pub-actions">[\s\S]*?<a href="[^"]+"/);}
 for(const id of ["agent-safeguards","software-evidence","public-institutions"]) assert.match(work,new RegExp(`<section[^>]*id="${id}"`));
 assert.match(about,/An independent research initiative based in Washington, DC\./);
 assert.doesNotMatch(about,/RISU LLC/i);
 assert.match(tools,/id="workbench"/);
 assert.match(data,/14474243">Download PDF/);
 assert.match(data,/14474231">Download the seven original CSV tables/);
});
