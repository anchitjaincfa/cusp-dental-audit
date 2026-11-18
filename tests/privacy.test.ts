import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";

const page=readFileSync(new URL("../app/page.tsx",import.meta.url),"utf8");
const layout=readFileSync(new URL("../app/layout.tsx",import.meta.url),"utf8");
const source=page+"\n"+layout;

test("public UI has no upload, network, persistence, analytics, or free-text path",()=>{
 for(const forbidden of ['type="file"',"fetch(","localStorage","sessionStorage","indexedDB","dangerouslySetInnerHTML","gtag(","posthog","segment","textarea"]){
  assert.equal(source.includes(forbidden),false,"forbidden UI capability: "+forbidden);
 }
 assert.equal(source.includes('type="text"'),false);
});

test("simulated-data and professional-advice notices ship in the UI",()=>{
 for(const required of ["Fictional demo","SIMULATED AUDIT","No uploader exists","FICTIONAL DATA / SIMULATED ANALYSIS","does not certify HIPAA compliance"]){
  assert.equal(page.includes(required),true,"missing safety copy: "+required);
 }
});

test("report values are derived rather than hard-coded",()=>{
 for(const required of ["grossCents","costsCents","counted.length","best?.savingsCents","report.savingsCents"]){
  assert.equal(page.includes(required),true,"missing derived report binding: "+required);
 }
});