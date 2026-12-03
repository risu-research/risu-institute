import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read=p=>readFile(new URL("../public/"+p,import.meta.url),"utf8");
test("December research records preserve institutional copy, scope and publication status",async()=>{
 const [home,pubs,data]=await Promise.all(["index.html","research/index.html","data/index.html"].map(read));
 for(const id of ["bigdata-2026-clawback","bigdata-2026-claimscope","bigdata-2026-trustmore","ssr-2026"]){
  assert.ok(home.includes("/research/#"+id)); assert.ok(pubs.includes('id="'+id+'"'));
 }
 for(const page of [home,pubs,data]){assert.match(page,/10\.7910\/DVN\/MFSD31/);assert.doesNotMatch(page,/Moon Hwan Lee|Moon Lee/);}
 assert.match(data,/id="federal-ai-safeguards"/);for(const n of ["227","1,816","3,611","25,651","14 April 2026"])assert.ok(data.includes(n));
 assert.match(pubs,/19 of 63 submissions, including 13 regular research papers/);
 assert.doesNotMatch(home,/Lightning talk selected|Poster paper accepted|Quito \(online\)/);
 assert.match(pubs,/openreview\.net\/forum\?id=qoOSn6TFQj/);
 assert.equal((data.match(/"@type":"Dataset"/g)||[]).length,2);
});
