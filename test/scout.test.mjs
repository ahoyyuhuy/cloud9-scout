import { test } from "node:test";
import assert from "node:assert";
import { coverageScore, operatorScore, tendencyProfile, scoutingReport } from "../lib/scout.mjs";

test("empty placements = 0 coverage, all gaps",()=>{
  const r=coverageScore([]); assert.equal(r.score,0); assert.equal(r.gaps.length,7);
});
test("smoke on A-main covers it fully",()=>{
  const r=coverageScore([{type:"smoke",x:18,y:28}]);
  assert.equal(r.zones.find(z=>z.id==="A-main").coverage,100);
  assert.ok(r.score>0);
});
test("operator long off-angle with escape grades high",()=>{
  const r=operatorScore({sightlineM:55,escape:true,offAngle:true,exposedFrom:1});
  assert.ok(r.score>=75); assert.equal(r.grade,"S");
});
test("operator short standard no-escape grades low with notes",()=>{
  const r=operatorScore({sightlineM:15,escape:false,offAngle:false,exposedFrom:4});
  assert.ok(r.score<45); assert.ok(r.notes.length>=3);
});
test("tendency heavy lean read",()=>{
  const r=tendencyProfile([{label:"A exec",count:9},{label:"B exec",count:2},{label:"Mid",count:1}]);
  assert.equal(r.rows[0].pct,75); assert.match(r.read,/Heavy lean/);
});
test("report combines all three",()=>{
  const r=scoutingReport({placements:[{type:"recon",x:50,y:50}],
    angle:{sightlineM:50,escape:true,offAngle:true,exposedFrom:1},
    rounds:[{label:"A exec",count:5},{label:"B exec",count:5}]});
  assert.ok(r.coverage.score>0); assert.ok(r.recommendations.length>=1);
});
