// All intervals are measured down the fore edge, in millimetres.
function makePattern({width, height, dark}, {pages, h, d, margin, copies, mode}) {
  const count = pages / 2;
  if (![pages,h,d,margin,copies,width,height].every(Number.isFinite) ||
      !Number.isInteger(count) || count < 5 || count > 2000 ||
      !Number.isInteger(margin) || margin < 0 || count - 2*margin < 5 ||
      h < 30 || h > 500 || d < 25 || d > 500 || ![1,2].includes(copies) ||
      !['fold','cut'].includes(mode) || width < 1 || height < 1)
    throw Error('Check dimensions, even page count and margins. Leave at least five working sheets.');
  const round = x => Math.round(2*x)/2;
  const xAt = i => -d * Math.cos(Math.PI*(i-.5)/count);
  const span = 2*d*Math.cos(Math.PI*margin/count);
  const pitch = (span+6)/copies;
  const scale = Math.min((pitch-6)/width, (h-6)/height);
  const rows = [];
  let bridged = 0, capped = 0, simplified = 0;
  for (let leaf=1; leaf<=count; leaf++) {
    const x = xAt(leaf);
    const row = {leaf, page:2*leaf-1, x, bands:[], action:'Leave untouched'};
    rows.push(row);
    if (leaf<=margin || leaf>count-margin) continue;
    const local = copies===1 ? x : Math.abs(x)<3 ? Infinity : x-Math.sign(x)*pitch/2;
    const col = Math.floor(width/2 + local/scale);
    const yAt = y => round((h-height*scale)/2 + y*scale);
    if (col>=0 && col<width) {
      let start = -1;
      for (let y=0; y<=height; y++) {
        if (y<height && dark(col,y)) {
          if (start<0) start=y;
        } else if (start>=0) {
          const a=yAt(start), b=yAt(y), last=row.bands.at(-1);
          if (b-a<3) simplified++;
          else if (last && a-last[1]<3) {last[1]=b; simplified++;}
          else row.bands.push([a,b]);
          start=-1;
        }
      }
    }
    if (!row.bands.length) {
      row.action = mode==='cut' ? 'Fold entire edge back 10 mm' : 'Fold entire edge back 12 mm';
    } else if (mode==='cut') {
      row.action='Cut 10 mm at each mark';
    } else {
      if (row.bands.length>1) bridged++;
      const a=row.bands[0][0], b=row.bands.at(-1)[1];
      row.bands=[[a,b]];
      const limit=Math.floor(2*(d-10))/2;
      row.insets=[Math.min(a,limit),Math.min(round(h-b),limit)];
      if (a>limit || round(h-b)>limit) capped++;
      row.action='Fold both corners';
    }
  }
  if (!rows.some(r=>r.bands.length)) throw Error('No printable bands. Try a bolder image or adjust the threshold.');
  return {rows,bridged,capped,simplified};
}
if (typeof module !== 'undefined') module.exports = makePattern;
