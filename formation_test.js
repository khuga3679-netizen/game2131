global.window=global;global.pause=0;global.fmt=()=>{};global.document={};
eval(require('fs').readFileSync('formation_module.js','utf8'));
let bad=0;for(const n of [3,5,12,24,30,64])FDB.forEach((f,i)=>{const s=FSLOTS(i,n);if(s.length!=n||s.some(p=>!isFinite(p.l+p.b+p.f))){bad++;console.log('BAD',f.th,n,s.length)}});console.log('slot errors',bad);
console.log('ค่ายกล'.padEnd(18),'W   D  dens spd turn | หน้า ข้าง หลัง รอบ push');
FDB.forEach((f,i)=>{const m=FM(i,24),p=v=>(v*100|0).toString().padStart(3);console.log((f.th).padEnd(22),m.W|0,m.Dp|0,p(m.dens),m.spd.toFixed(2),m.turn.toFixed(2),'|',p(m.D.f),p(m.D.s),p(m.D.r),p(m.D.a),m.push.toFixed(2))});
