
/* ===== ระบบจัดกระบวนทัพ (Military Formation System) =====
   เพิ่มค่ายกลใหม่: FDB.push({id,th,zh,ic,gen:(n,S)=>[{l,b,f}],sp,pros,cons})
   l=ซ้าย/ขวา  b=ลึกไปด้านหลัง (0=หน้าสุด)  f=ทิศที่หน่วยหันหน้า (0=หน้า, ±1.57=ข้าง, 3.14=หลัง)
   คุณสมบัติทุกอย่างคำนวณจากพิกัดหน่วย ไม่ได้กำหนดตายตัว */
(()=>{
const S0=24,PI=Math.PI,wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const out=p=>{p.f=Math.atan2(p.l,-p.b);return p};
const blk=(cl_,cb,k,w,S,f)=>{const a=[];for(let i=0;i<k;i++)a.push({l:cl_+((i%w)-(Math.min(w,k)-1)/2)*S,b:cb+(i/w|0)*S,f});return a};
const ring=(a,n,R,off)=>{for(let i=0;i<n;i++){const t=2*PI*i/n+(off||0);a.push(out({l:Math.sin(t)*R,b:-Math.cos(t)*R}))}};
window.FDB=[
{id:'sq',th:'ค่ายกลสี่เหลี่ยม',zh:'方阵',ic:'▭',gen:(n,S)=>{const w=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/w),a=[];for(let i=0;i<n;i++){const c=i%w,r=i/w|0;let f=0;if(r==rows-1&&rows>1)f=PI;else if(c==0&&r>0)f=-1.57;else if(c==w-1&&r>0)f=1.57;a.push({l:(c-(w-1)/2)*S,b:r*S,f})}return a},
 pros:'หน่วยขอบหันออกทั้งสี่ด้าน แนวแน่น ป้องกันรอบด้านได้ดี',cons:'ก้อนใหญ่ เคลื่อนช้า หมุนทั้งก้อนยาก และกำลังไม่พุ่งรวมเป็นจุด'},
{id:'arrow',th:'ค่ายกลหัวลูกศร',zh:'锋矢阵',ic:'▲',gen:(n,S)=>{const mw=Math.max(3,Math.ceil(Math.sqrt(n*1.2))),a=[];let r=0;while(a.length<n){const k=Math.min(r+1,mw);for(let j=0;j<k&&a.length<n;j++)a.push({l:(j-(k-1)/2)*S*.95,b:r*S*.9,f:0});r++}return a},
 pros:'รวมกำลังหน้าเป็นจุดเดียว แรงทลายแนวสูง',cons:'ด้านข้างบางและทุกหน่วยหันหน้าไปข้างหน้า ถูกตีข้างเสียเปรียบ'},
{id:'circle',th:'ค่ายกลวงกลม',zh:'圆阵',ic:'◯',gen:(n,S)=>{const a=[],n1=n<=14?n:Math.ceil(n*.65),n2=n-n1;ring(a,n1,Math.max(S,n1*S*1.05/6.283));if(n2)ring(a,n2,Math.max(S*.8,n2*S*1.05/6.283),.3);return a},
 pros:'หันออกทุกทิศ มีแนวป้องกันทุกด้าน',cons:'ความหนาแน่นแต่ละด้านไม่พอ วงบางแตกได้ ยิงพลธนูในวงได้จำกัด'},
{id:'crane',th:'ค่ายกลปีกกระเรียน',zh:'鹤翼阵',ic:'⋀',sp:1,gen:(n,S)=>{const nb=Math.ceil(n*.3),a=blk(0,S*1.4,nb,3,S,0);for(let j=0;j<n-nb;j++){const sd=j&1?1:-1,k=j>>1;a.push({l:sd*(S*1.6+k*S*1.35),b:S*1.4-k*S*.45,f:0})}return a},
 pros:'ปีกกว้าง ควบคุมพื้นที่ด้านข้างและโอบได้',cons:'กินพื้นที่กว้าง หน่วยห่างกัน กลางทัพบาง'},
{id:'bagua',th:'ค่ายกลแปดทิศ',zh:'八阵图',ic:'✲',gen:(n,S)=>{const c=Math.max(1,Math.ceil(n/9)),a=blk(0,0,c,Math.ceil(Math.sqrt(c)),S*.85,0),rest=n-c,R=S*(2+Math.sqrt(n)*.5);for(let g=0;g<8;g++){const m=Math.floor(rest/8)+(g<rest%8?1:0),t=g*PI/4,w=Math.max(1,Math.round(Math.sqrt(m)));for(let i=0;i<m;i++)a.push({l:Math.sin(t)*R+((i%w)-(w-1)/2)*S*.8,b:-Math.cos(t)*R+(i/w|0)*S*.8,f:t})}return a.slice(0,n)},
 pros:'แปดกลุ่มรอบแกนกลาง หันออกทุกทิศ ช่วยเสริมกันได้',cons:'มีช่องว่างระหว่างกลุ่ม ใช้พื้นที่มาก แต่ละกลุ่มเล็กรับแรงปะทะเดี่ยว'},
{id:'arhat',th:'ค่ายกลอรหันต์',zh:'罗汉阵',ic:'◎',gen:(n,S)=>{const s=S*.85,a=[{l:0,b:0,f:0}];let k=1;while(a.length<n){const r=k*s,m=Math.max(6,Math.floor(6.283*r/s));for(let i=0;i<m&&a.length<n;i++){const t=2*PI*i/m;a.push(out({l:Math.sin(t)*r,b:-Math.cos(t)*r}))}k++}return a},
 pros:'หนาทึบหลายชั้นทุกทิศ ทะลวงยาก',cons:'อัดแน่นมาก ช้า ขยับ/เปลี่ยนรูปยาก'},
{id:'moon',th:'ค่ายกลจันทร์เสี้ยว',zh:'偃月阵',ic:'☾',gen:(n,S)=>{const m=Math.ceil(n/2),hw=Math.max(S*2,n*S*.32),A=hw*.55,a=[];for(let i=0;i<n;i++){const k=i>>1,l=((k/Math.max(1,m-1))*2-1)*hw;a.push({l,b:A*(1-(l/hw)**2)+(i&1)*S*.9,f:0})}return a},
 pros:'ปีกสองข้างยื่นหน้า คุมพื้นที่หน้าและข้าง',cons:'ส่วนโค้งต้องคงระยะ ถ้าเสียรูปจะเกิดช่องว่าง'},
{id:'fish',th:'ค่ายกลเกล็ดปลา',zh:'鱼鳞阵',ic:'⬡',gen:(n,S)=>{const w=Math.ceil(Math.sqrt(n*1.4)),a=[];for(let i=0;i<n;i++){const r=i/w|0,c=i%w;a.push({l:(c-(w-1)/2)*S*.9+(r&1)*S*.45,b:r*S*.75,f:c==0?-1.4:c==w-1?1.4:0})}return a},
 pros:'แถวเหลื่อมซ้อนแน่น ด้านหน้าหนา หน่วยปลายแถวหันป้องกันข้าง',cons:'ลึกและแน่น เปลี่ยนทิศช้า ด้านหลังไม่มีผู้หัน'},
{id:'snake',th:'ค่ายกลงูยาว',zh:'长蛇阵',ic:'〰',gen:(n,S)=>Array.from({length:n},(_,i)=>({l:Math.sin(i*.7)*7,b:i*S*.9,f:0})),
 pros:'แนวต่อเนื่อง ใช้พื้นที่ยาว ผ่านทางแคบได้',cons:'กว้างแค่หน่วยเดียว บางทั้งหน้า/ข้าง/หลัง เปลี่ยนทิศทั้งแนวยาก'},
{id:'goose',th:'ค่ายกลปีกห่าน',zh:'雁行阵',ic:'⟋',gen:(n,S)=>Array.from({length:n},(_,i)=>{const k=i>>1;return{l:(k-n/4)*S*1.1+(i&1)*S*.5,b:k*S*.7+(i&1)*S*.9,f:0}}),
 pros:'แนวเฉียงเหลื่อมกัน เข้าปะทะทีละช่วง ใช้ภูมิประเทศได้',cons:'ปลายเฉียงเปิดโล่ง ด้านข้างบาง'},
{id:'circ2',th:'ค่ายกลปีกพยัคฆ์',zh:'虎翼阵',ic:'⩔',gen:(n,S)=>{const nb=Math.ceil(n*.45),a=blk(0,0,nb,4,S,0);for(let j=0;j<n-nb;j++){const sd=j&1?1:-1,k=j>>1;a.push({l:sd*(S*2.6+k*S*.9),b:S*.4+k*S*.75,f:0})}return a},
 pros:'แกนกลางหนา ปีกพับกลับรอหุบเป็นกรงเล็บ',cons:'ปีกสั้นและเฉียงถอยหลัง คุมพื้นที่ข้างน้อย'},
{id:'dragon',th:'ค่ายกลมังกรบิน',zh:'龙飞阵',ic:'🐉',gen:(n,S)=>{const a=[{l:0,b:0,f:0},{l:-S*.5,b:S*.8,f:0},{l:S*.5,b:S*.8,f:0}];for(let i=3;i<n;i++){const k=(i-3)>>1,sd=i&1?1:-1;a.push({l:Math.sin(k*.6)*S*2.4+sd*S*.5,b:S*1.8+k*S,f:0})}return a.slice(0,n)},
 pros:'ตัวคดเคี้ยวเลี้ยวได้คล่อง หัวพุ่งนำ',cons:'ตัวเป็นแนวบาง มีแต่หัวที่รับแรงปะทะ'},
{id:'bird',th:'ค่ายกลนกโผบิน',zh:'鸟翔阵',ic:'⋁',gen:(n,S)=>{const nt=Math.floor(n*.15),a=[{l:0,b:0,f:0}];for(let j=1;j<n-nt;j++){const sd=j&1?1:-1,k=(j+1)>>1;a.push({l:sd*k*S*1.5,b:k*S*1.1,f:0})}for(let i=0;i<nt;i++)a.push({l:0,b:S*2.5+i*S*1.2,f:0});return a.slice(0,n)},
 pros:'เบา กางปีกเร็ว เคลื่อนที่คล่อง',cons:'ปีกเป็นแนวเดี่ยวห่างกัน ช่องว่างมาก ทุกด้านบาง'},
{id:'coil',th:'ค่ายกลอสรพิษขดตัว',zh:'蛇蟠阵',ic:'🌀',gen:(n,S)=>{const a=[];let t=0;for(let i=0;i<n;i++){const r=S*.6+t*S*.95/6.283;a.push(out({l:Math.sin(t)*r,b:-Math.cos(t)*r}));t+=S*.95/r}return a},
 pros:'ขดแน่นลึก ป้องกันรอบทิศ',cons:'ปลายก้นหอยเป็นช่องเปิด เคลื่อนช้า'},
{id:'lotus',th:'ค่ายกลดอกบัว',zh:'莲花阵',ic:'✿',gen:(n,S)=>{const c=Math.max(1,Math.ceil(n*.25)),a=blk(0,0,c,Math.ceil(Math.sqrt(c)),S*.9,0),rest=n-c,R=S*(2+Math.sqrt(c)*.9);for(let g=0;g<6;g++){const m=Math.floor(rest/6)+(g<rest%6?1:0);for(let i=0;i<m;i++){const tt=g*PI/3+((i-(m-1)/2)*S*.85/R),rr=R+(i&1)*S*.75;a.push(out({l:Math.sin(tt)*rr,b:-Math.cos(tt)*rr}))}}return a.slice(0,n)},
 pros:'แกนกลางและกลีบหกทิศหันออก ช่วยกันรับ',cons:'ช่องระหว่างกลีบ แต่ละกลีบเล็ก'}];
FDB.find(f=>f.id=='circ2').id='tiger';
const slots=(id,n)=>{const f=FDB[id],P=f.gen(n,S0*(f.sp||1)).map(p=>({l:p.l,b:p.b,f:p.f||0})),ml=P.reduce((s,p)=>s+p.l,0)/P.length,mb=Math.min(...P.map(p=>p.b));P.forEach(p=>{p.l-=ml;p.b-=mb});return P};
window.FSLOTS=(id,n)=>{const P=slots(id,n);P.forEach(p=>p.nb=P.filter(q=>q!==p&&Math.hypot(q.l-p.l,q.b-p.b)<S0*1.6).length);return P.sort((x,y)=>x.nb-y.nb||x.b-y.b)};
/* คุณสมบัติจากรูปทรง: ความกว้าง/ลึก/หนาแน่น/คล่องตัว/ป้องกันแต่ละด้าน */
const MC=new Map();
window.FM=(id,n)=>{const k=id+':'+n;let m=MC.get(k);if(m)return m;const P=slots(id,n),S=S0;
 const ls=P.map(p=>p.l),bs=P.map(p=>p.b),W=Math.max(...ls)-Math.min(...ls)+S,Dp=Math.max(...bs)+S;
 const nb=P.reduce((s,p)=>s+P.filter(q=>q!==p&&Math.hypot(q.l-p.l,q.b-p.b)<S*1.6).length,0)/P.length,dens=Math.min(1,nb/6);
 const el=Math.max(W,Dp)/Math.min(W,Dp),mob=cl(1.15-.5*dens,.5,1.15),turn=cl(1.1-.45*dens-.22*Math.log2(Math.max(1,el)),.15,1.1);
 const face=(dl,db)=>{const lane=new Map(),phi=Math.atan2(dl,-db);P.forEach(p=>{const pr=Math.round((p.l*db-p.b*dl)/22),ds=p.l*dl+p.b*db;let e=lane.get(pr);if(!e)lane.set(pr,e={c:0,m:-1e9,p:null});e.c++;if(ds>e.m){e.m=ds;e.p=p}});
  const ks=[...lane.keys()],span=Math.max(...ks)-Math.min(...ks)+1;let dep=0,rd=0;lane.forEach(e=>{dep+=Math.min(e.c,4)/4;rd+=Math.abs(wrap(e.p.f-phi))<1.22?1:0});dep/=lane.size;rd/=lane.size;
  return Math.pow(dep,.6)*(lane.size/span)*Math.min(1,lane.size/(Math.sqrt(n)*.6))*(.25+.75*rd)};
 const f=face(0,-1),s=(face(-1,0)+face(1,0))/2,r=face(0,1),a=Math.pow(f*s*s*r,.25);
 const lead=P.filter(p=>p.b<=S*.6).length,push=cl(1.3-.45*lead/Math.sqrt(n),.9,1.3);
 m={P,W,Dp,dens,mob,turn,spd:mob*(.8+.2*turn),D:{f,s,r,a},push,lead};MC.set(k,m);return m};
/* ผลในเกม: ความเร็ว แรงปะทะ และการลดดาเมจตามทิศที่ถูกตี */
const has=u=>u&&u.k=='u'&&u.fm>=0&&FDB[u.fm];
window.FSPD=u=>has(u)?cl(FM(u.fm,u.fn||12).spd/.85,.55,1.25):1;
window.FPUSH=a=>has(a)?FM(a.fm,a.fn||12).push:1;
window.FDEF=(a,t)=>{if(!has(t))return 1;const m=FM(t.fm,t.fn||12),r=Math.abs(wrap(Math.atan2(a.y-t.y,a.x-t.x)-(t.fh||0)));return 1.25-.6*(r<.785?m.D.f:r<2.356?m.D.s:m.D.r)};
/* ===== ห้องทดลองค่ายกล: ดูจากด้านบน เปรียบเทียบสองแบบ ===== */
let FP=0,SA=2,SB=1,SN=24;
const col=d=>`hsl(${Math.round(d*120)},70%,45%)`,pc=v=>Math.round(v*100);
function paint(cv,id){const m=FM(id,SN),X=cv.getContext('2d'),w=cv.width,h=cv.height;X.clearRect(0,0,w,h);
 const sc=Math.min((w-110)/m.W,(h-110)/m.Dp,1.7),cx=w/2,cy=h/2-m.Dp*sc/2+10,pt=p=>[cx+p.l*sc,cy+p.b*sc];
 const zone=(x,y,ww,hh,d,t)=>{X.fillStyle=col(d)+'';X.globalAlpha=.28;X.fillRect(x,y,ww,hh);X.globalAlpha=1;X.fillStyle='#f3e6c8';X.font='11px sans-serif';X.textAlign='center';X.fillText(t+' '+pc(d),x+ww/2,y+hh/2+4)};
 const x0=cx-m.W*sc/2,x1=cx+m.W*sc/2,y1=cy+m.Dp*sc;
 zone(x0,cy-46,m.W*sc,36,m.D.f,'หน้า');zone(x0-52,cy,48,m.Dp*sc,m.D.s,'ซ้าย');zone(x1+4,cy,48,m.Dp*sc,m.D.s,'ขวา');zone(x0,y1+10,m.W*sc,30,m.D.r,'หลัง');
 m.P.forEach(p=>{const [x,y]=pt(p);X.fillStyle='#4aa3ff';X.beginPath();X.arc(x,y,Math.max(3,5*sc),0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=1.2;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(p.f)*9*sc*.9,y-Math.cos(p.f)*9*sc*.9);X.stroke()});
 X.fillStyle='#d4a446';X.font='12px sans-serif';X.fillText('↑ ทิศหน้า',cx,12)}
const bar=(t,v,mx,c)=>`<div style="display:grid;grid-template-columns:96px 1fr 34px;gap:6px;align-items:center"><span>${t}</span><i style="height:8px;background:#fff2;border-radius:4px"><b style="display:block;height:8px;width:${cl(v/mx,0,1)*100}%;background:${c||'#d4a446'};border-radius:4px"></b></i><span>${v<2?pc(v):Math.round(v)}</span></div>`;
function info(id){const m=FM(id,SN),f=FDB[id],ks=[['หน้า',m.D.f],['ข้าง',m.D.s],['หลัง',m.D.r]].sort((a,b)=>a[1]-b[1]);
 return bar('ความกว้าง px',m.W,420)+bar('ความลึก px',m.Dp,420)+bar('ความหนาแน่น',m.dens,1)+bar('ความเร็วเดิน',m.spd,1.15)+bar('เปลี่ยนทิศ',m.turn,1.1)+bar('ป้องกันหน้า',m.D.f,1,col(m.D.f))+bar('ป้องกันข้าง',m.D.s,1,col(m.D.s))+bar('ป้องกันหลัง',m.D.r,1,col(m.D.r))+bar('รอบทิศ',m.D.a,1,col(m.D.a))+bar('แรงทลายหน้า',m.push-.8,.55)
 +`<p style="margin:6px 0 2px">👍 ${f.pros}</p><p style="margin:2px 0">👎 ${f.cons}</p><p style="margin:2px 0;opacity:.8">📐 คำนวณได้: จุดอ่อนที่สุดคือด้าน${ks[0][0]} (${pc(ks[0][1])}) • หน่วยแนวหน้า ${m.lead} นาย</p>`}
function cmp(){const a=FM(SA,SN),b=FM(SB,SN),fa=FDB[SA].th,fb=FDB[SB].th,mu=(x,y)=>x.push*(1.25-.6*y),r=(n,x,y,why)=>`<tr><td>${n}</td><td style="color:${x>=y?'#7d7':'#e66'}">${(x/y).toFixed(2)}×</td><td style="opacity:.8">${why}</td></tr>`;
 return `<table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr style="color:#d4a446"><td>สถานการณ์ (ดาเมจที่ A ทำได้ ÷ ที่ B ทำได้)</td><td>A:B</td><td>เหตุผลทางกายภาพ</td></tr>`
 +r('ปะทะหน้าต่อหน้า',mu(a,b.D.f),mu(b,a.D.f),`แรงทลาย ${a.push.toFixed(2)} vs ${b.push.toFixed(2)} / หน้าป้องกัน ${pc(a.D.f)} vs ${pc(b.D.f)}`)
 +r('A ตีข้าง B (B หันหน้ารับ A ไม่ทัน)',mu(a,b.D.s),mu(b,a.D.f),`ข้างของ B ป้องกันเพียง ${pc(b.D.s)}`)
 +r('B ตีข้าง A',mu(a,b.D.f),mu(b,a.D.s),`ข้างของ A ป้องกันเพียง ${pc(a.D.s)}`)
 +r('ความเร็ว / เข้าตำแหน่งก่อน',a.spd,b.spd,`ความเร็ว ${a.spd.toFixed(2)} vs ${b.spd.toFixed(2)} • เปลี่ยนทิศ ${a.turn.toFixed(2)} vs ${b.turn.toFixed(2)}`)+'</table>'}
function render(){const o=document.getElementById('flab');if(!o)return;o.querySelector('#fnv').textContent=SN;[['A',SA],['B',SB]].forEach(([k,id])=>{paint(o.querySelector('#fc'+k),id);o.querySelector('#fi'+k).innerHTML=info(id)});o.querySelector('#fcmp').innerHTML=cmp()}
window.FAP=k=>{FLAB();fmt(k?SB:SA)};
window.FLAB=()=>{let o=document.getElementById('flab');if(o){o.remove();pause=FP;return}FP=pause;pause=1;o=document.createElement('div');o.id='flab';
 o.style.cssText='position:fixed;inset:0;z-index:99;background:#000d;overflow:auto;padding:10px;color:#f3e6c8;font:13px/1.4 sans-serif';
 const opts=i=>FDB.map((f,j)=>`<option value="${j}" ${j==i?'selected':''}>${f.ic} ${f.th} ${f.zh}</option>`).join(''),sty='style="width:100%;padding:5px;background:#3a2a18;color:inherit;border:1px solid #d4a446;border-radius:6px"';
 const colm=(k,i)=>`<div style="background:#221a12;border:1px solid #5b3e14;border-radius:8px;padding:8px"><select id="fs${k}" ${sty}>${opts(i)}</select><canvas id="fc${k}" width="400" height="330" style="width:100%;background:#2c4a2a;border-radius:6px;margin:6px 0"></canvas><div id="fi${k}"></div><button ${sty} onclick="FAP(${k=='B'?1:0})">⚔ ใช้ค่ายกลนี้กับกองที่เลือก</button></div>`;
 o.innerHTML=`<div style="max-width:960px;margin:auto"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><b style="color:#d4a446;font-size:16px">🔬 ห้องทดลองค่ายกล (มุมมองด้านบน)</b><span>กำลังพล <input id="fn" type="range" min="6" max="60" value="${SN}"> <b id="fnv"></b> <button onclick="FLAB()" style="padding:4px 10px">✕ ปิด</button></span></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:8px">${colm('A',SA)}${colm('B',SB)}</div><div id="fcmp" style="margin-top:8px;background:#221a12;border:1px solid #5b3e14;border-radius:8px;padding:8px"></div><p style="opacity:.7;font-size:12px">จุดฟ้า=ทหาร ขีดขาว=ทิศที่หันหน้า พื้นที่ข้างรูปคือความแข็งของด้านนั้น (เขียว=แข็ง แดง=อ่อน) ค่าทุกตัวคำนวณจากตำแหน่งหน่วยจริง</p></div>`;
 document.body.appendChild(o);o.querySelector('#fsA').onchange=e=>{SA=+e.target.value;render()};o.querySelector('#fsB').onchange=e=>{SB=+e.target.value;render()};o.querySelector('#fn').oninput=e=>{SN=+e.target.value;render()};render()};
})();
