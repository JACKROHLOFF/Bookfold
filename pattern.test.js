const assert = require('node:assert/strict');
const make = require('./pattern');
const opts={pages:318,h:188,d:130,margin:5,copies:1,mode:'cut'};
const mask={width:1079,height:1366,dark:(x,y)=> x===217 ?
  (y>=397&&y<648)||(y>=894&&y<1074)||(y>=1079&&y<1127) :
  (y>=1&&y<304)||(y>=517&&y<1352)};
const {rows}=make(mask,opts);
assert.equal(rows.length,159);
assert.equal(rows[13].page,27);
assert.equal(rows.filter(r=>r.action==='Leave untouched').length,10);
assert.deepEqual(rows[62].bands,[[56,89.5],[122,153]]);
assert.deepEqual(rows[79].bands,[[3,43.5],[72,183]]);
assert.ok(Math.abs(rows[62].x+42.85)<.01);
const folded=make(mask,{...opts,mode:'fold'});
assert.deepEqual(folded.rows[79].insets,[3,5]);
assert.ok(folded.bridged>0);
assert.equal(make(mask,{...opts,copies:2}).rows[79].bands.length,0);
assert.throws(()=>make(mask,{...opts,pages:317}));
assert.throws(()=>make(mask,{...opts,margin:79}));
assert.throws(()=>make({...mask,dark:()=>false},opts));
for(const mode of ['fold','cut']) for(const pages of [100,318,400]) {
  const result=make({...mask,dark:(x,y)=>y<150},{...opts,pages,mode});
  for(const r of result.rows) {
    assert.ok(Math.abs(r.x+result.rows.at(-r.leaf).x)<1e-9);
    if (r.insets) assert.ok(r.insets.every(v=>v<=120));
    const edges=[0,...r.bands.flat(),188];
    edges.slice(1).forEach((v,i)=>assert.ok(v*2%1===0 && v-edges[i]>=3));
  }
}
console.log('Projection, physical limits and original pattern checks passed.');
