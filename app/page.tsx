"use client";

import {useEffect,useMemo,useState} from "react";
import {buildAudit,formatCents,seedSubscriptions,type Finding,type Subscription} from "@/lib/audit";

type Step="home"|"practice"|"bills"|"review"|"analysis"|"report";
const steps:Step[]=["practice","bills","review","analysis","report"];
const stageCopy=["Reading fictional invoice fields","Normalizing recurring costs","Checking capability overlap","Applying safety rules","Reconciling the one-page plan"];
const presets=[
 {id:"solo",name:"Solo practice",detail:"1 provider, 1 location",providers:1},
 {id:"growing",name:"Growing practice",detail:"3 providers, 1 location",providers:3}
] as const;

function Icon({name}:{name:"arrow"|"check"|"shield"|"file"}){
 const paths={arrow:"M5 12h14m-5-5 5 5-5 5",check:"m5 12 4 4L19 6",shield:"M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4",file:"M7 3h7l4 4v14H7V3Zm7 0v5h4"}[name];
 return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={paths}/></svg>;
}

export default function Home(){
 const[step,setStep]=useState<Step>("home");
 const[preset,setPreset]=useState("solo");
 const[subscriptions,setSubscriptions]=useState<Subscription[]>(seedSubscriptions);
 const[stage,setStage]=useState(0);
 const report=useMemo(()=>buildAudit(subscriptions),[subscriptions]);
 const counted=report.findings.filter((item)=>item.savingsCents>0);
 const grossCents=counted.reduce((sum,item)=>sum+item.grossSavingsCents,0);
 const costsCents=counted.reduce((sum,item)=>sum+item.costsCents,0);
 const best=counted.reduce<Finding|undefined>((top,item)=>!top||item.savingsCents>top.savingsCents?item:top,undefined);
 const active=steps.indexOf(step);

 useEffect(()=>{
  if(step!=="analysis")return;
  setStage(0);
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){const quick=window.setTimeout(()=>setStep("report"),250);return()=>window.clearTimeout(quick);}
  const timer=window.setInterval(()=>setStage((value)=>{
   if(value>=stageCopy.length-1){window.clearInterval(timer);window.setTimeout(()=>setStep("report"),550);return value;}
   return value+1;
  }),650);
  return()=>window.clearInterval(timer);
 },[step]);

 function reset(){setSubscriptions(seedSubscriptions);setPreset("solo");setStage(0);setStep("home");}
 function toggle(id:string){setSubscriptions((items)=>items.map((item)=>item.id===id?{...item,included:!item.included}:item));}
 
 return <main id="main">
  <a className="skip" href="#content">Skip to content</a>
  <header className="topbar">
   <button className="brand" onClick={reset} aria-label="Cusp home"><span>C</span>Cusp</button>
   <div className="top-actions"><span className="demo-chip">Fictional demo</span>{step!=="home"&&<button className="link-btn" onClick={reset}>Restart</button>}</div>
  </header>

  {step==="home"&&<div id="content" className="landing shell">
   <section className="hero">
    <p className="eyebrow">Software clarity for independent dental practices</p>
    <h1>Find the quiet leaks in your software spend.</h1>
    <p className="lede">Cusp turns vendor bills into a calm, one-page savings plan with visible assumptions, effort, and operational risk.</p>
    <div className="hero-actions"><button className="primary large" onClick={()=>setStep("practice")}>Run the simulated audit <Icon name="arrow"/></button><span>No account. No documents. No data collection.</span></div>
    <div className="trust"><div><Icon name="shield"/><span><b>Synthetic by design.</b> Every practice, vendor, price, and finding is invented.</span></div><div><Icon name="check"/><span><b>Human decisions stay human.</b> Critical systems are always review-only.</span></div></div>
   </section>
   <aside className="preview" aria-label="Sample report preview">
    <div className="preview-head"><span>SIMULATED AUDIT</span><b>Prepared by Cusp</b></div>
    <p>Annual modeled opportunity</p><strong>{formatCents(228000)}</strong><small>after modeled transition costs</small>
    <div className="bars"><div><span>Current</span><i style={{width:"100%"}}/><b>{formatCents(234200)}/mo</b></div><div><span>Modeled</span><i style={{width:"92%"}}/><b>{formatCents(215200)}/mo</b></div></div>
    <ol><li><span>01</span><div><b>Right-size admin tiers</b><small>Low risk, high confidence</small></div><strong>{formatCents(11900)}</strong></li><li><span>02</span><div><b>Review phone plan</b><small>Transition cost included</small></div><strong>{formatCents(7100)}</strong></li></ol>
   </aside>
  </div>}

  {step!=="home"&&step!=="analysis"&&step!=="report"&&<section id="content" className="flow shell">
   <Progress active={active}/>
   {step==="practice"&&<>
    <header className="flow-title"><p className="eyebrow">Step 1 of 3</p><h1>Choose a fictional practice shape.</h1><p>This preset frames the story only. It cannot accept real practice details.</p></header>
    <div className="presets">{presets.map((item)=><button key={item.id} className={preset===item.id?"selected":""} aria-pressed={preset===item.id} onClick={()=>setPreset(item.id)}><span className="radio">{preset===item.id&&<Icon name="check"/>}</span><b>{item.name}</b><p>{item.detail}</p><small>{item.providers===1?"Lean owner-operated workflow":"Shared operational workflow"}</small></button>)}</div>
    <Notice/>
    <Actions back={()=>setStep("home")} next={()=>setStep("bills")} label="View sample bills"/>
   </>}

   {step==="bills"&&<>
    <header className="flow-title"><p className="eyebrow">Step 2 of 3</p><h1>A sample packet, already prepared.</h1><p>No uploader exists in this public build. These eight invoice summaries are fictional repository data.</p></header>
    <div className="packet"><div className="packet-head"><div className="file-stack"><Icon name="file"/></div><div><b>Fictional November invoices</b><span>8 simulated documents</span></div><span className="ready"><Icon name="check"/> Ready</span></div><div className="file-grid">{subscriptions.map((item)=><article key={item.id}><span>PDF</span><div><b>{item.vendor}</b><small>{item.category}</small></div><strong>{formatCents(item.monthlyCents)}</strong></article>)}</div></div>
    <div className="callout"><Icon name="shield"/><p><b>Production boundary:</b> a future service should accept vendor invoices only, never patient records. Uploading remains absent until security, deletion, provider agreements, and formal review are complete.</p></div>
    <Actions back={()=>setStep("practice")} next={()=>setStep("review")} label="Review simulated extraction"/>
   </>}

   {step==="review"&&<>
    <header className="flow-title"><p className="eyebrow">Step 3 of 3</p><h1>Review the simulated extraction.</h1><p>Only bounded controls are available. Nothing is stored, sent, tracked, or placed in the URL.</p></header>
    <div className="spend-strip"><div><span>Included spend</span><b>{formatCents(report.currentCents)}/mo</b></div><div><span>Included tools</span><b>{subscriptions.filter((item)=>item.included).length}</b></div><div><span>Scenario</span><b>{presets.find((item)=>item.id===preset)?.name}</b></div></div>
    <div className="sub-table" role="table" aria-label="Fictional subscriptions"><div className="sub-head" role="row"><span role="columnheader">Include</span><span role="columnheader">Vendor and plan</span><span role="columnheader">Safety</span><span role="columnheader">Seats</span><span role="columnheader">Monthly</span></div>{subscriptions.map((item)=><div className={item.included?"sub-row":"sub-row excluded"} role="row" key={item.id}><span role="cell"><label className="switch"><input type="checkbox" checked={item.included} onChange={()=>toggle(item.id)} aria-label={"Include "+item.vendor}/><i/></label></span><span role="cell"><b>{item.vendor}</b><small>{item.product} / {item.category}</small></span><span role="cell"><em className={item.critical?"review-tag":"standard-tag"}>{item.critical?"Review only":"Standard"}</em></span><span role="cell" className="seat-value">{item.seats}</span><strong role="cell">{formatCents(item.monthlyCents)}</strong></div>)}</div>
    <Actions back={()=>setStep("bills")} next={()=>setStep("analysis")} label="Run simulated analysis" disabled={subscriptions.filter((item)=>item.included).length<2}/>
   </>}
  </section>}

  {step==="analysis"&&<section id="content" className="analysis" aria-live="polite">
   <div className="orbit" aria-hidden="true"><i/><i/><b>C</b></div><p className="eyebrow">Simulated analysis</p><h1>{stageCopy[stage]}</h1><p>Applying deterministic rules to {subscriptions.filter((item)=>item.included).length} fictional subscriptions.</p>
   <ol>{stageCopy.map((label,index)=><li key={label} className={index<stage?"done":index===stage?"active":""}><span>{index<stage?<Icon name="check"/>:index+1}</span>{label}</li>)}</ol>
   <button className="link-btn" onClick={()=>setStep("report")}>Skip animation and view report</button>
  </section>}

  {step==="report"&&<section id="content" className="report-wrap">
   <div className="report-toolbar shell"><span><i/> Simulated audit complete</span><div><button className="secondary" onClick={reset}>Start over</button><button className="primary" onClick={()=>window.print()}>Print report</button></div></div>
   <article className="report">
    <div className="fiction-banner">FICTIONAL DATA / SIMULATED ANALYSIS / NOT PROFESSIONAL ADVICE</div>
    <header className="report-head"><div><p>SOFTWARE SAVINGS AUDIT</p><h1>{presets.find((item)=>item.id===preset)?.name} sample</h1><span>Prepared Nov 17, 2026 by Cusp</span></div><div className="monogram">C</div></header>
    <section className="metrics"><div><span>Current spend</span><b>{formatCents(report.currentCents)}</b><small>per month</small></div><div className="highlight"><span>Counted savings</span><b>{formatCents(report.savingsCents)}</b><small>per month, net modeled costs</small></div><div><span>Annual opportunity</span><b>{formatCents(report.annualSavingsCents)}</b><small>deterministic estimate</small></div></section>
    <section className="best"><span>BEST NEXT MOVE</span><div><h2>{best?.title??"No counted action in this scenario"}</h2><p>{best?.action??"Re-include a standard fictional tool to see a counted opportunity. Critical systems remain review-only."}</p></div><b>{best?formatCents(best.savingsCents)+"/mo":"$0"}</b></section>
    <section className="findings"><div className="section-title"><div><span>PRIORITIZED PLAN</span><h2>{report.findings.length} findings. {counted.length} count toward savings.</h2></div><p>Every amount reconciles to a line item. Critical systems stay review-only and add zero dollars.</p></div>{(["Do now","Review","Keep"] as const).map((group)=><div className="finding-group" key={group}><h3>{group}</h3>{report.findings.filter((item)=>item.group===group).map((finding)=><FindingCard key={finding.id} finding={finding}/>)}</div>)}</section>
    <section className="reconcile"><div><span>Gross modeled savings</span><b>{formatCents(grossCents)}</b></div><div><span>Modeled transition costs</span><b>-{formatCents(costsCents)}</b></div><div><span>Counted monthly savings</span><b>{formatCents(report.savingsCents)}</b></div></section>
    <footer className="report-foot"><Icon name="shield"/><p><b>Fictional demonstration.</b> Vendor names, invoices, prices, evidence, and savings are invented. Cusp does not certify HIPAA compliance and does not provide legal, clinical, security, accounting, or procurement advice. Verify contracts, data migration, retention, security controls, configurations, and any required business associate agreement before acting.</p></footer>
    <div className="print-notice">Cusp fictional demonstration. Not legal, clinical, security, financial, procurement, or HIPAA-compliance advice.</div>
   </article>
  </section>}
 </main>;
}

function Progress({active}:{active:number}){return <nav aria-label="Audit progress"><ol className="progress">{["Practice","Bills","Review"].map((label,index)=><li key={label} className={index<active?"done":index===active?"active":""} aria-current={index===active?"step":undefined}><span>{index<active?<Icon name="check"/>:index+1}</span>{label}</li>)}</ol></nav>;}
function Actions({back,next,label,disabled=false}:{back:()=>void;next:()=>void;label:string;disabled?:boolean}){return <div className="actions"><button className="secondary" onClick={back}>Back</button><button className="primary" onClick={next} disabled={disabled}>{label}<Icon name="arrow"/></button></div>;}
function Notice(){return <div className="notice"><b>Demo data only</b><p>Every practice, vendor, invoice, price, compliance state, and recommendation in this experience is fictional.</p></div>;}
function FindingCard({finding}:{finding:Finding}){return <article className="finding"><div className="finding-top"><div><p>{finding.reviewOnly?"REVIEW ONLY":"COUNTED OPPORTUNITY"} / {finding.confidence} confidence</p><h4>{finding.title}</h4></div><strong>{finding.savingsCents?formatCents(finding.savingsCents)+"/mo":finding.group==="Keep"?"Keep":"$0 counted"}</strong></div><p>{finding.action}</p><div className="tags"><span>Effort: {finding.effort}</span><span>Risk: {finding.risk}</span><span>Checked: {finding.checked}</span>{finding.costsCents>0&&<span>Costs: {formatCents(finding.costsCents)}</span>}</div><details><summary>Evidence and checks</summary><p>{finding.rationale}</p><ul>{finding.verify.map((item)=><li key={item}>{item}</li>)}</ul><small>Source: fictional catalog record and simulated invoice packet.</small></details></article>;}
