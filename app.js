import { UTILITY, ZONES, scoutingReport } from "./lib/scout.mjs";
let tool="smoke", placements=[{type:"smoke",x:18,y:28},{type:"recon",x:50,y:50}];
const rounds=[{label:"A exec",count:6},{label:"B exec",count:3},{label:"Mid control",count:4},{label:"Eco rush",count:1}];
const $=id=>document.getElementById(id);
for(const [k,u] of Object.entries(UTILITY)){
  const b=document.createElement("button"); b.textContent=u.label; b.dataset.k=k;
  b.onclick=()=>{tool=k;render()}; $("tools").append(b);
}
rounds.forEach((r,i)=>{
  const l=document.createElement("label");
  l.innerHTML=`${r.label} <input type="number" min="0" value="${r.count}" data-i="${i}">`;
  l.querySelector("input").oninput=e=>{rounds[i].count=+e.target.value||0;render()};
  $("rounds").append(l);
});
const cv=$("board"), ctx=cv.getContext("2d");
cv.onclick=e=>{
  const r=cv.getBoundingClientRect();
  placements.push({type:tool,x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100});
  render();
};
$("clear").onclick=()=>{placements=[];render()};
for(const id of ["sight","exposed","escape","off"]) $(id).oninput=render;
function draw(rep){
  ctx.clearRect(0,0,640,440);
  ctx.fillStyle="#0b1220";ctx.fillRect(0,0,640,440);
  ctx.strokeStyle="#1e3a5f";for(let i=0;i<=10;i++){ctx.beginPath();ctx.moveTo(i*64,0);ctx.lineTo(i*64,440);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*44);ctx.lineTo(640,i*44);ctx.stroke();}
  for(const p of placements){const u=UTILITY[p.type];
    ctx.beginPath();ctx.arc(p.x/100*640,p.y/100*440,u.radius/100*640,0,7);
    ctx.fillStyle=u.color+"55";ctx.fill();ctx.strokeStyle=u.color;ctx.stroke();}
  for(const z of rep.coverage.zones){
    ctx.beginPath();ctx.arc(z.x/100*640,z.y/100*440,7,0,7);
    ctx.fillStyle=z.coverage>=40?"#22c55e":"#ef4444";ctx.fill();
    ctx.fillStyle="#e2e8f0";ctx.font="12px sans-serif";
    ctx.fillText(`${z.id} ${z.coverage}%`,z.x/100*640+10,z.y/100*440+4);}
}
function current(){return scoutingReport({placements,rounds,angle:{
  sightlineM:+$("sight").value,exposedFrom:+$("exposed").value,
  escape:$("escape").checked,offAngle:$("off").checked}});}
function render(){
  document.querySelectorAll("#tools button").forEach(b=>b.classList.toggle("on",b.dataset.k===tool));
  const rep=current(); draw(rep);
  $("covOut").textContent=`Coverage score ${rep.coverage.score}/100 · ${placements.length} utility placed (click board to add ${UTILITY[tool].label})`;
  $("gaps").innerHTML=rep.coverage.gaps.length?`<li>⚠ Gaps: ${rep.coverage.gaps.join(", ")}</li>`:"<li>✅ All chokes covered</li>";
  $("opOut").textContent=`Operator angle ${rep.operator.score}/100 (grade ${rep.operator.grade}) ${rep.operator.notes.join(" · ")}`;
  $("tenOut").textContent=rep.tendency.read+" "+rep.tendency.rows.map(r=>`${r.label} ${r.pct}%`).join(" · ");
  $("recs").innerHTML=rep.recommendations.map(r=>`<li>${r}</li>`).join("");
}
$("export").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(current(),null,2)],{type:"application/json"}));
  a.download="cloud9-scout-report.json";a.click();
};
render();
