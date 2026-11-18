import assert from "node:assert/strict";
import test from "node:test";
import {buildAudit,formatCents,seedSubscriptions} from "../lib/audit.ts";

test("seed report reconciles in integer cents",()=>{
 const report=buildAudit(seedSubscriptions);
 assert.equal(report.currentCents,234200);
 assert.equal(report.savingsCents,19000);
 assert.equal(report.annualSavingsCents,228000);
 assert.equal(report.savingsCents,report.findings.reduce((sum,item)=>sum+item.savingsCents,0));
});

test("sensitivity flags force review-only with zero savings",()=>{
 const changed=seedSubscriptions.map((item)=>item.id==="phone"?{...item,touchesPhi:true}:item);
 const finding=buildAudit(changed).findings.find((item)=>item.id==="voice-tier");
 assert.equal(finding?.reviewOnly,true);
 assert.equal(finding?.savingsCents,0);
 assert.equal(finding?.group,"Review");
});

test("savings are capped by actual spend net of modeled costs",()=>{
 const changed=seedSubscriptions.map((item)=>item.id==="phone"?{...item,monthlyCents:5000}:item);
 const finding=buildAudit(changed).findings.find((item)=>item.id==="voice-tier");
 assert.equal(finding?.savingsCents,3800);
});

test("each counted finding has unique target subscriptions",()=>{
 const counted=buildAudit(seedSubscriptions).findings.filter((item)=>item.savingsCents>0);
 const ids=counted.flatMap((item)=>item.targetIds);
 assert.equal(new Set(ids).size,ids.length);
});

test("excluding a subscription removes its action",()=>{
 const report=buildAudit(seedSubscriptions.map((item)=>item.id==="phone"?{...item,included:false}:item));
 assert.equal(report.savingsCents,11900);
});

test("formatter preserves cents and rejects fractions of a cent",()=>{
 assert.equal(formatCents(14950),"$149.50");
 assert.throws(()=>formatCents(10.5));
});