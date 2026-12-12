// 在網站根目錄執行：node _src/review/cache/bio4/gen.js  → 產生 review/data/bio4.q.js
const fs=require('fs');
const D='_src/review/cache/bio4/';
let all=[];
for(const f of ['p1','p2','p3','p4','p5','p6','p7']){
  all=all.concat(new Function('return ['+fs.readFileSync(D+f+'.js','utf8')+']')());
}
const byId={};all.forEach(q=>byId[q.id]=q);
const oldIds=Object.keys(byId);

// ---- SVG helpers ----
const S=(w,h,inner,max)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max||w}px;display:block;margin:6px 0" font-size="12" font-family="sans-serif" stroke="currentColor" fill="none" stroke-width="1.5">${inner}</svg>`;
const T=(x,y,s,a,c)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" fill="${c||'currentColor'}" stroke="none">${s}</text>`;
const R=(x,y,w,h,s,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${f?`fill="${f}" fill-opacity=".22" stroke="${f}"`:''}/>`+(s!==''&&s!=null?T(x+w/2,y+h/2+4,s):'');
const L=(a,b,c,d,col,dash)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${col?`stroke="${col}"`:''} ${dash?'stroke-dasharray="4 3"':''}/>`;
const A=(a,b,c,d,col)=>{const ang=Math.atan2(d-b,c-a),k=7;const p=(t)=>[c-k*Math.cos(ang+t),d-k*Math.sin(ang+t)].map(v=>v.toFixed(1)).join(',');return L(a,b,c,d,col)+`<polygon points="${c},${d} ${p(.45)} ${p(-.45)}" fill="${col||'currentColor'}" stroke="none"/>`;};
const RED='#d6453d',BLU='#2f6fd1',GRN='#177245',ORG='#d98a1f';
// 密碼框列
const codons=(x,y,arr,cols)=>arr.map((s,i)=>R(x+i*58,y,54,24,s,cols&&cols[i])).join('');

const svgs={};
// griffith-2
svgs['bio4-griffith-2']=S(460,150,
 [['甲 活 R','鼠活',GRN],['乙 活 S','鼠死',RED],['丙 熱殺 S','鼠活',GRN],['丁 熱殺S＋活R','鼠死；血中有活S',RED]]
 .map((r,i)=>R(10,8+i*35,150,28,r[0])+A(162,22+i*35,200,22+i*35)+R(202,8+i*35,200,28,r[1],r[2])).join('')
 +T(230,150,'丁組的 S 菌子代仍全有莢膜 → 轉形性狀可遺傳','start'),460);
// hershey-2
svgs['bio4-hershey-2']=S(420,170,
 R(30,10,70,120,'')+L(30,60,100,60)+T(65,38,'上清液')+T(65,100,'沉澱')+R(130,10,70,120,'')+L(130,60,200,60)+T(165,38,'上清液')+T(165,100,'沉澱')
 +`<rect x="40" y="65" width="50" height="14" fill="${RED}" stroke="none" opacity=".7"/>`+`<rect x="140" y="64" width="50" height="40" fill="${RED}" stroke="none" opacity=".7"/>`
 +T(65,150,'感染太短／未感染','middle')+T(165,150,'正常結果','middle')
 +T(222,40,'紅＝³²P 放射性','start')+T(222,60,'左：上清液也有訊號','start')+T(222,80,'→ 部分 DNA 未注入','start'),420);
// evidence-2 曲線
svgs['bio4-evidence-2']=S(420,180,
 L(40,150,400,150)+L(40,20,40,150)+T(20,40,'4','end')+T(20,100,'2','end')+T(20,145,'1','end')
 +`<polyline points="50,100 130,100 150,45 220,45 240,100 300,100 320,125 380,125" stroke="${BLU}"/>`
 +T(90,168,'G₁')+T(185,168,'S→G₂→M')+T(270,168,'G₁')+T(350,168,'減數後')+T(80,92,'2','middle',BLU)+T(185,38,'4','middle',BLU)+T(350,118,'1','middle',BLU)
 +T(215,14,'DNA 單位','middle'),420);
// recomb-2 U 形管
svgs['bio4-recomb-2']=S(420,160,
 `<path d="M40 20 V110 Q40 140 70 140 H350 Q380 140 380 110 V20"/>`+`<path d="M60 20 V105 Q60 120 75 120 H345 Q360 120 360 105 V20"/>`
 +L(210,120,210,140,ORG)+T(210,155,'濾膜（擋細胞與噬菌體；DNA 片段可過）')
 +`<circle cx="50" cy="80" r="8" fill="${BLU}" stroke="none"/>`+`<circle cx="370" cy="80" r="8" fill="${GRN}" stroke="none"/>`+T(50,60,'甲')+T(370,60,'乙')
 +`<path d="M120 100 q8 -12 16 0 q8 12 16 0 q8 -12 16 0" stroke="${RED}"/>`+T(160,90,'游離 DNA →','start',RED),420);
// watson-2 熔解曲線
svgs['bio4-watson-2']=S(420,190,
 L(50,150,400,150)+L(50,20,50,150)+T(225,178,'溫度（℃）')+T(10,90,'雙股%','start')
 +`<path d="M60 140 C150 140 160 135 190 85 S230 30 260 30 L390 30" stroke="${BLU}"/>`
 +`<path d="M60 140 C190 140 210 135 250 85 S290 30 320 30 L390 30" stroke="${RED}"/>`
 +L(190,85,190,150,BLU,1)+L(250,85,250,150,RED,1)+T(190,165,'甲 82','middle',BLU)+T(250,165,'乙 90','middle',RED)+T(330,60,'乙：G–C 多（3 氫鍵）','middle',RED),420);
// central-2 HIV
svgs['bio4-central-2']=S(480,80,
 R(5,25,70,30,'病毒 RNA',BLU)+A(78,40,108,40)+T(93,32,'反轉錄','middle')+R(110,25,60,30,'DNA',GRN)+A(172,40,202,40)+T(187,32,'轉錄','middle')
 +R(204,25,70,30,'mRNA',ORG)+A(277,40,307,40)+T(292,32,'轉譯','middle')+R(309,25,80,30,'病毒蛋白質',RED),480);
// meselson-2 帶型
(()=>{let s='';const gens=[0,1,2,3,4];gens.forEach((g,i)=>{const x=20+i*85;s+=R(x,10,60,110,'')+T(x+30,138,'第 '+g+' 代');
 const tot=Math.pow(2,g);const mid=g==0?0:2;const light=g==0?0:tot-2;const heavy=g==0?1:0;
 const bars=(y,f,n)=>n?`<rect x="${x+8}" y="${y}" width="44" height="12" fill="${f}" fill-opacity=".7" stroke="none"/>`+T(x+30,y+10,n,'middle','#fff'):'';
 s+=bars(24,RED,heavy?'重':'')+bars(58,ORG,mid?'中 '+mid:'')+bars(92,BLU,light?'輕 '+light:'');});
 svgs['bio4-meselson-2']=S(460,150,s+T(10,150,'（每代雙股 DNA 數：1、2、4、8、16；中間帶永遠 2 個）','start'),460)})();
// lagging-2
svgs['bio4-lagging-2']=S(440,150,
 L(20,60,420,60)+L(20,90,420,90)+`<circle cx="220" cy="75" r="6" fill="${ORG}" stroke="none"/>`+T(220,50,'起始點（複製泡）')
 +A(215,66,40,66,GRN)+A(225,66,400,66,GRN)+T(60,115,'左叉：領先股（連續）')
 +[130,95,60].map((x,i)=>A(x+30,84,x,84,RED)).join('')+[290,325,360].map(x=>A(x,84,x+30,84,RED)).join('')
 +T(220,138,'紅＝延滯股岡崎片段；每片段 1 個引子；領先股每叉 1 個','middle'),440);
// template-2
svgs['bio4-template-2']=S(440,110,
 T(10,24,'5′','start')+R(30,10,330,22,'A T G G C T T G G T A A',BLU)+T(375,26,'3′','start')+T(60,6,'編碼股＝此題的模版','start')
 +T(10,74,'3′','start')+R(30,60,330,22,'U A C C G A A C C A U U',RED)+T(375,76,'5′','start')+T(10,104,'新合成的 RNA 由 5′→3′：UUACCAAGCCAU（右→左讀）','start'),440);
// processing-2
svgs['bio4-processing-2']=S(480,110,
 R(5,20,60,30,'E1',BLU)+R(65,20,100,30,'內含子')+R(165,20,60,30,'E2',BLU)+R(225,20,100,30,'內含子')+R(325,20,60,30,'E3',BLU)+R(385,20,90,30,'內含子')
 +A(240,55,240,75)+R(150,76,60,28,'E1',BLU)+R(210,76,60,28,'E2',BLU)+R(270,76,60,28,'E3',BLU)+T(60,95,'成熟 mRNA（外顯子相接）','middle'),480);
// polysome-2
svgs['bio4-polysome-2']=S(460,150,
 L(20,110,440,110)+T(20,130,'5′','start')+T(440,130,'3′','end')
 +[[60,10],[135,25],[210,40],[285,60],[360,85]].map(([x,n],i)=>`<ellipse cx="${x}" cy="104" rx="14" ry="10" fill="${GRN}" fill-opacity=".3"/>`+L(x,94,x,94-n*0.8,RED)+T(x,94-n*0.8-4,n+' aa')).join('')
 +T(230,146,'右端多肽最長 → 核糖體走最遠 → 右端是 3′'),460);
// operon-2
svgs['bio4-operon-2']=S(460,150,
 R(10,10,90,28,'調節基因',BLU)+R(130,10,60,28,'啟動子')+R(190,10,60,28,'操作子',ORG)+R(250,10,170,28,'結構基因',GRN)
 +T(10,66,'抑制蛋白不能結合操作子 →','start')+A(220,80,220,48,RED)+T(220,96,'RNA 聚合酶順利通過')+A(250,106,400,106,GRN)+T(330,125,'結構基因持續轉錄'),460);
// deletion-2
svgs['bio4-deletion-2']=S(420,130,
 T(5,28,'正常','start')+['a','b','c','d','e','f','g'].map((c,i)=>R(60+i*45,10,40,26,c,(c=='d'||c=='e')?RED:BLU)).join('')
 +T(5,110,'缺失','start')+['a','b','c','f','g'].map((c,i)=>R(60+i*45,92,40,26,c,BLU)).join('')
 +T(210,68,'聯會時，正常染色體上多出的 d e 無法配對 → 拱成環','middle',RED),420);
// nondisj-2
svgs['bio4-nondisj-2']=S(480,150,
 R(190,5,100,26,'初級精母 46')+A(240,33,150,55)+A(240,33,330,55)+R(100,55,100,26,'次級 23','#2f6fd1')+R(280,55,100,26,'次級 23','#2f6fd1')
 +A(150,83,90,110)+A(150,83,210,110)+A(330,83,290,110)+A(330,83,370,110)
 +R(60,110,60,26,'24',RED)+R(180,110,60,26,'22',RED)+R(260,110,60,26,'23',GRN)+R(340,110,60,26,'23',GRN)+T(480,125,'','end')
 +T(150,148,'第二次分裂無分離'),480);
// frameshift-2
svgs['bio4-frameshift-2']=S(480,120,
 T(5,24,'原序列','start')+codons(70,8,['AUG','GAA','CCU','AAG','UUC','UAA'],[BLU,0,0,0,0,RED])
 +T(5,84,'插入 C 後','start')+codons(70,68,['AUG','GCA','ACC','UAA','GUU','CUA'],[BLU,ORG,ORG,RED,0,0])+T(250,112,'讀框位移 → 第 4 個密碼即終止'),480);
// pcr-2 倍增
svgs['bio4-pcr-2']=S(440,150,
 [1,2,3,4,5].map((n,i)=>{const h=Math.min(2**n*3.5,110);return `<rect x="${40+i*75}" y="${130-h}" width="40" height="${h}" fill="${BLU}" fill-opacity=".4"/>`+T(60+i*75,125-h,2**n+' 雙股')+T(60+i*75,145,'循環 '+n)}).join(''),440);
// flow-2 質體
svgs['bio4-flow-2']=S(460,150,
 `<circle cx="90" cy="70" r="45"/>`+T(90,60,'質體')+T(90,76,'AmpR 基因')+T(90,92,'TetR 基因','middle',ORG)
 +A(145,70,205,70)+T(175,60,'插入')+`<circle cx="290" cy="70" r="45"/>`+T(290,56,'重組質體')+T(290,74,'AmpR 有效')+T(290,92,'TetR 失活','middle',RED)
 +T(380,60,'選：能長 Amp','start')+T(380,80,'不能長 Tet','start',RED),460);
// extract-2
svgs['bio4-extract-2']=S(300,200,
 R(60,20,180,150,'')+L(60,45,240,45,'currentColor')+T(35,18,'負極 −')+T(35,190,'正極 ＋')
 +[[100,'丙 最大',70],[150,'乙',105],[200,'甲 最小',150]].map(([x,t,y])=>'').join('')
 +R(80,48,40,8,'',RED)+R(130,85,40,8,'',ORG)+R(180,140,40,8,'',BLU)
 +T(100,70,'丙')+T(150,107,'乙')+T(200,162,'甲')+T(255,100,'↓ DNA 向正極','start'),300);
// nonsense-2
svgs['bio4-nonsense-2']=S(440,100,
 R(20,10,400,22,'')+R(20,10,60,22,'',RED)+T(50,50,'第30個：只剩 29 aa','middle',RED)
 +R(20,62,400,22,'')+R(20,62,380,22,'',GRN)+T(210,100,'第190個：只缺最後約 10 aa','middle',GRN),440);
// missense-2
svgs['bio4-missense-2']=S(440,130,
 T(5,22,'編碼股 5′','start')+codons(90,8,['G','A','G'],[0,RED,0]).replace(/54/g,'30')
 ,440);
// 簡化 missense：重寫
svgs['bio4-missense-2']=S(440,130,
 T(5,22,'編碼股','start')+['G','A','G'].map((c,i)=>R(80+i*40,8,36,24,c,i==1?RED:0)).join('')+T(240,26,'→ GTG（A→T）','start')
 +T(5,60,'模版股','start')+['C','T','C'].map((c,i)=>R(80+i*40,46,36,24,c,i==1?RED:0)).join('')+T(240,64,'→ CAC（T→A）','start')
 +T(5,98,'mRNA','start')+['G','A','G'].map((c,i)=>R(80+i*40,84,36,24,c,i==1?RED:0)).join('')+T(240,102,'→ GUG：Glu→Val','start'),440);

// ---- 修正與附圖 ----
const fix=(id,fn)=>{if(!byId[id])throw new Error('no '+id);fn(byId[id])};
fix('bio4-frameshift-2',q=>{q.sol=q.sol.replace('答案為「3 個以上且第 2 個起的胺基酸不同」。','多肽共 3 個胺基酸，第 2 個起皆與原序列不同。')});
for(const id in svgs){fix(id,q=>{q.sol=q.sol+svgs[id]})}
const lec=require('./lecture_q.json');
let replaced=0,kept={};
const nodes=[...new Set(all.map(q=>q.node))];
const fin=[];
for(const n of nodes){
  const ex=all.filter(q=>q.node===n).sort((a,b)=>b.lv-a.lv);
  const L=lec.filter(q=>q.node===n).sort((a,b)=>b.lv-a.lv||(b.src!=='講義')-(a.src!=='講義'));
  let pick=L.slice(0,3);
  if(pick.length&&!pick.some(q=>q.lv===3)){const e3=ex.find(q=>q.lv===3);if(e3)pick=pick.slice(0,2).concat([e3]);}
  if(pick.length<3){const have=new Set(pick);const rest=ex.filter(q=>!pick.includes(q)).sort((a,b)=>(b.src!=='自編')-(a.src!=='自編')||b.lv-a.lv);if(!pick.some(q=>q.lv===3)){const e3=ex.find(q=>q.lv===3);if(e3&&!pick.includes(e3))pick.push(e3)}for(const r of rest){if(pick.length>=3)break;if(r.lv===1&&pick.length>=2)continue;if(!pick.includes(r))pick.push(r)}}
  replaced+=ex.filter(q=>!pick.includes(q)).length;
  pick.forEach((q,i)=>{const o=Object.assign({},q);delete o._k;o.id=n+'-'+(i+1);o.node=n;if(o.src.startsWith('講義'))o.src='講義';fin.push(o)});
}
all=fin;
// 順序依節點分群
const order=[];
const mapSrc=fs.readFileSync('review/data/bio4.map.js','utf8');
const nodeOrder=[...mapSrc.matchAll(/id:"(bio4-[a-z0-9-]+)"/g)].map(m=>m[1]);
all.sort((a,b)=>nodeOrder.indexOf(a.node)-nodeOrder.indexOf(b.node)||a.lv-b.lv);
fs.writeFileSync('review/data/bio4.q.js','REVIEW.questions("bio4", '+JSON.stringify(all,null,1)+');\n');
console.log('replaced',replaced);console.log('wrote',all.length,'svg',Object.keys(svgs).length);
