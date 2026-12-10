// Core scouting math — pure, testable, no DOM.
export const UTILITY = {
  smoke: { label: "Smoke", radius: 9, color: "#7dd3fc", weight: 1.0 },
  flash: { label: "Flash", radius: 13, color: "#fde047", weight: 0.7 },
  recon: { label: "Recon", radius: 15, color: "#86efac", weight: 0.8 },
  trap:  { label: "Trap",  radius: 7,  color: "#f0abfc", weight: 0.9 },
};
// Abstract training map zones (not a game map asset): chokes coaches must cover.
export const ZONES = [
  { id: "A-main", site: "A", x: 18, y: 28, value: 3 },
  { id: "A-link", site: "A", x: 34, y: 46, value: 2 },
  { id: "Mid",    site: "M", x: 50, y: 50, value: 3 },
  { id: "B-link", site: "B", x: 66, y: 54, value: 2 },
  { id: "B-main", site: "B", x: 82, y: 72, value: 3 },
  { id: "A-site", site: "A", x: 14, y: 62, value: 2 },
  { id: "B-site", site: "B", x: 86, y: 38, value: 2 },
];
const dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

export function zoneCoverage(placements, zones=ZONES){
  return zones.map(z=>{
    let best=0, by=null;
    for(const p of placements){
      const u=UTILITY[p.type]; if(!u) continue;
      const d=dist(p,z);
      const c=Math.max(0,1-d/u.radius)*u.weight;
      if(c>best){best=c;by=p.type;}
    }
    return {...z, coverage:Math.round(best*100), coveredBy:by};
  });
}
export function coverageScore(placements){
  const zc=zoneCoverage(placements);
  const total=zc.reduce((s,z)=>s+z.value,0);
  const got=zc.reduce((s,z)=>s+z.value*z.coverage/100,0);
  return { score: total?Math.round(got/total*100):0, zones:zc,
           gaps: zc.filter(z=>z.coverage<40).map(z=>z.id) };
}
// Operator angle: long sightline + escape route + off-angle surprise.
export function operatorScore(angle){
  const sight=Math.min(1,(angle.sightlineM||0)/60);
  const escape=angle.escape?1:0.25;
  const off=angle.offAngle?1:0.45;
  const exposed=Math.min(1,(angle.exposedFrom||0)/4);
  const s=sight*45+escape*25+off*20+(1-exposed)*10;
  return { score:Math.round(s),
    grade: s>=75?"S":s>=60?"A":s>=45?"B":"C",
    notes:[ sight<0.5&&"Sightline too short for Operator value",
            !angle.escape&&"No escape route — one-and-done risk",
            !angle.offAngle&&"Standard angle, likely pre-aimed",
            exposed>0.5&&"Exposed from 3+ positions" ].filter(Boolean) };
}
// Opponent tendency profiler from round counts a coach enters from VOD review.
export function tendencyProfile(rounds){
  const total=rounds.reduce((s,r)=>s+(r.count||0),0);
  if(!total) return { total:0, rows:[], read:"No rounds entered yet." };
  const rows=rounds.map(r=>({...r,pct:Math.round((r.count||0)/total*100)}))
                   .sort((a,b)=>b.pct-a.pct);
  const top=rows[0];
  const read = top.pct>=45
    ? `Heavy lean: ${top.label} ${top.pct}% — stack utility there early.`
    : top.pct>=30
    ? `Moderate lean: ${top.label} ${top.pct}% — default cover, save one utility to react.`
    : `Balanced opponent (top tendency only ${top.pct}%) — play info utility first.`;
  return { total, rows, read };
}
export function scoutingReport({placements=[],angle={},rounds=[]}={}){
  const cov=coverageScore(placements), op=operatorScore(angle), ten=tendencyProfile(rounds);
  const recs=[];
  if(cov.gaps.length) recs.push(`Cover gaps: ${cov.gaps.join(", ")}`);
  if(op.score<60) recs.push("Reposition Operator: "+(op.notes[0]||"improve angle"));
  recs.push(ten.read);
  return { coverage:cov, operator:op, tendency:ten, recommendations:recs,
           generatedAt:new Date().toISOString() };
}
