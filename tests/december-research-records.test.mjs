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
 const ssr=[...pubs.matchAll(/<article\b[^>]*\bid="ssr-2026"[^>]*>[\s\S]*?<\/article>/g)];
 assert.equal(ssr.length,1,"SSR publication record must be unique");
 for(const value of ["Regular research paper","Presented 14 December","Published online 14 December 2026","Springer LNCS 17386 (2027), pp. 210–231","https://doi.org/10.1007/978-3-032-47240-3_10","https://ssresearch26.umbc.edu/program/schedule/","/tools/#rac-conformance"]) assert.ok(ssr[0][0].includes(value),value);
 assert.doesNotMatch(home,/Lightning talk selected|Poster paper accepted|Quito \(online\)/);
 assert.match(pubs,/openreview\.net\/forum\?id=qoOSn6TFQj/);
 const records=[...data.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(m=>JSON.parse(m[1])).filter(record=>record["@type"]==="Dataset");
 const identifiers=records.map(record=>record.identifier);
 assert.equal(new Set(identifiers).size,records.length,"Dataset identifiers must be unique");
 for(const record of records){
  assert.match(record.identifier,/^10\.\d{4,9}\/\S+$/);
  assert.equal(record.url,"https://doi.org/"+record.identifier);
  assert.ok(record.name && record.version,"Dataset title and version are required");
 }
 for(const [id,version] of [["GYY4TM","1.0"],["MFSD31","2.0"],["VYY0XH","1.0"],["OBCNBN","1.0"]]){
  const record=records.find(x=>x.identifier==="10.7910/DVN/"+id);
  assert.ok(record,"Missing dataset "+id);
  assert.equal(record.version,version,id);
 }
});
