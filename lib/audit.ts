export type Category = "Back office" | "Phone" | "Reputation" | "Patient communication" | "Digital forms" | "Practice management" | "Imaging" | "Backup";
export type Subscription = { id: string; vendor: string; product: string; category: Category; monthlyCents: number; seats: number; critical: boolean; touchesPhi: boolean; included: boolean };
export type Finding = { id: string; targetIds: string[]; group: "Do now" | "Review" | "Keep"; title: string; action: string; savingsCents: number; confidence: "High" | "Medium"; effort: "Low" | "Medium" | "High"; risk: "Low" | "Medium" | "High"; reviewOnly: boolean; rationale: string; verify: string[]; checked: string };

export const seedSubscriptions: Subscription[] = [
  { id:"frontdesk", vendor:"PracticeHarbor", product:"Core Suite", category:"Practice management", monthlyCents:64900, seats:8, critical:true, touchesPhi:true, included:true },
  { id:"imaging", vendor:"ImageNest", product:"Imaging Cloud", category:"Imaging", monthlyCents:49700, seats:7, critical:true, touchesPhi:true, included:true },
  { id:"recall", vendor:"RecallRelay", product:"Patient Connect", category:"Patient communication", monthlyCents:42900, seats:6, critical:true, touchesPhi:true, included:true },
  { id:"forms", vendor:"FormBright", product:"Digital Intake", category:"Digital forms", monthlyCents:14900, seats:5, critical:true, touchesPhi:true, included:true },
  { id:"phone", vendor:"VoiceDesk", product:"Office Voice", category:"Phone", monthlyCents:17100, seats:4, critical:false, touchesPhi:false, included:true },
  { id:"team", vendor:"TeamNest", product:"Staff Planner Plus", category:"Back office", monthlyCents:12900, seats:12, critical:false, touchesPhi:false, included:true },
  { id:"reviews", vendor:"BrightReview", product:"Growth Tier", category:"Reputation", monthlyCents:19900, seats:2, critical:false, touchesPhi:false, included:true },
  { id:"backup", vendor:"VaultSpring", product:"Secure Archive", category:"Backup", monthlyCents:11900, seats:1, critical:true, touchesPhi:true, included:true }
];

const candidateFindings: Finding[] = [
  { id:"team-tier", targetIds:["team"], group:"Do now", title:"Right-size the staff planning tier", action:"Model a lower tier for the fictional six-person team.", savingsCents:4900, confidence:"High", effort:"Low", risk:"Low", reviewOnly:false, rationale:"The seeded plan supports more seats and locations than the selected scenario uses.", verify:["Confirm active staff and renewal date","Check whether lower tiers preserve payroll export"], checked:"Nov 17, 2026" },
  { id:"voice-bundle", targetIds:["phone"], group:"Do now", title:"Consolidate the office phone add-on", action:"Compare the standalone fictional phone plan with the included back-office bundle.", savingsCents:17100, confidence:"Medium", effort:"Medium", risk:"Low", reviewOnly:false, rationale:"The sample catalog shows overlapping calling and voicemail capabilities.", verify:["Test number portability","Confirm emergency and outage procedures"], checked:"Nov 17, 2026" },
  { id:"review-tier", targetIds:["reviews"], group:"Do now", title:"Move reputation tools to the core tier", action:"Model the core tier instead of the fictional growth package.", savingsCents:7000, confidence:"High", effort:"Low", risk:"Low", reviewOnly:false, rationale:"The seed scenario does not use the extra-location or campaign features.", verify:["Confirm campaign history export","Check contract downgrade window"], checked:"Nov 17, 2026" },
  { id:"communications-review", targetIds:["recall","forms"], group:"Review", title:"Review communication and forms overlap", action:"Verify workflow, export, retention, and BAA terms before considering any change.", savingsCents:0, confidence:"Medium", effort:"High", risk:"High", reviewOnly:true, rationale:"Both fictional tools touch patient workflows, so no savings are counted.", verify:["Obtain and review applicable agreements","Test data export and message retention","Validate staff and patient workflow"], checked:"Nov 17, 2026" },
  { id:"core-keep", targetIds:["frontdesk","imaging","backup"], group:"Keep", title:"Keep core clinical and resilience systems", action:"No replacement recommendation; use renewal conversations only.", savingsCents:0, confidence:"High", effort:"High", risk:"High", reviewOnly:true, rationale:"Operational dependency and data-retention risk outweigh unsupported savings.", verify:["Review renewal pricing","Confirm backups and restoration tests","Document vendor exit paths"], checked:"Nov 17, 2026" }
];

export function formatCents(cents: number): string {
  if (!Number.isInteger(cents) || cents < 0) throw new Error("Money must be non-negative integer cents");
  return new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", maximumFractionDigits:0 }).format(cents / 100);
}

export function buildAudit(subscriptions: Subscription[]) {
  for (const item of subscriptions) if (!Number.isInteger(item.monthlyCents) || item.monthlyCents < 0) throw new Error("Invalid money");
  const included = subscriptions.filter((item) => item.included);
  const includedIds = new Set(included.map((item) => item.id));
  const findings = candidateFindings.filter((finding) => finding.targetIds.some((id) => includedIds.has(id)));
  const counted = new Set<string>();
  for (const finding of findings) {
    if (finding.savingsCents === 0) continue;
    if (finding.reviewOnly) throw new Error("Review-only findings cannot count savings");
    for (const id of finding.targetIds) {
      if (counted.has(id)) throw new Error("A subscription cannot be counted twice");
      counted.add(id);
    }
  }
  const currentCents = included.reduce((sum, item) => sum + item.monthlyCents, 0);
  const savingsCents = findings.reduce((sum, item) => sum + item.savingsCents, 0);
  return { currentCents, savingsCents, annualSavingsCents: savingsCents * 12, findings };
}