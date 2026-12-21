"""python _src/build_biology_6.py [--images]，首次從原 PDF 產圖加 --images。"""
from individual_unit import ROOT,SRC,printed
from pathlib import Path
from PIL import Image
import re,json,sys,fitz,os
os.chdir(ROOT)
def read(p):return Path(p).read_text(encoding='utf-8-sig')
def write(p,s):Path(p).write_text(s,encoding='utf8')
units=[]
for line in read(SRC/'bio6.txt').strip().splitlines():
 if line.startswith('#'):units.append((line[1:],[]))
 else:
  row=line.strip().split('|')
  assert len(row)==8
  units[-1][1].append(row)
answers=[l.split('|') for l in read(SRC/'bio6-answers.txt').strip().splitlines()]
stems=read(SRC/"bio6-stems.txt").strip().splitlines()
assert len(stems)==78
counts=[5,5,6,3,4,5,5,4,1,14,26]
assert len(answers)==sum(counts)==78
pages=[(1,7),(8,15),(16,22),(22,25),(25,31),(32,34),(35,39),(39,47),(48,49),(50,52),(52,58)]
# 原圖座標以每頁等寬 680 為準，手動保留題組共用圖與跨頁題幹
boxes={3:(279,558),4:(590,749),5:(305,495),6:(646,868),7:(61,330),9:(151,405),10:(152,585),11:(538,807),12:(479,661),13:(303,554),14:(62,277),15:(63,322),18:(61,269),19:(273,875),20:(278,750),23:(53,857),24:(300,476),26:(61,342),27:(72,282),28:(309,524),29:(378,574),30:(50,591),32:(351,500),33:(49,459),34:(48,377),35:(587,846),36:(184,392),37:(66,330),38:(418,787),40:(130,301),41:(294,481),42:(161,285),43:(481,776),44:(62,312),46:(419,778),49:(351,527)}
qboxes={7:(450,869),15:(346,865),21:(297,857),22:(41,330),24:(485,839),25:(57,343),31:(320,837),34:(385,862),39:(70,563),47:(78,751),49:(676,899),50:(59,891),51:(53,874),52:(28,744),53:(59,869),54:(29,900),55:(51,890),56:(40,865),57:(63,863),58:(48,192)}
folder=Path('biology/img/bio6');folder.mkdir(exist_ok=True)
if '--images' in sys.argv:
 pdf=fitz.open('G:/我的雲端硬碟/生物第六單元.pdf')
 assert len(pdf)==58
 for n,p in enumerate(pdf,1):
  r=1600/p.rect.width
  pix=p.get_pixmap(matrix=fitz.Matrix(r,r))
  im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
  for k,b in [('p',{n:(0,905)}),('f',boxes),('q',qboxes),('h',{52:(744,895)})]:
   if n in b:
    a,z=b[n];im.crop(tuple(round(v*1600/680) for v in (46,a,636,z))).save(folder/f'{k}{n}.webp',quality=88,method=3)
def fig(k,n,title):
 name=f'{k}{n}.webp'
 with Image.open(folder/name) as im:w,h=im.size
 return f'<figure class="fig"><a href="img/bio6/{name}" target="_blank" rel="noopener"><img loading="lazy" width="{w}" height="{h}" src="img/bio6/{name}" alt="{title}，PDF 第 {n} 頁"></a><figcaption>{title} · PDF {n}／印刷 {printed(dict(offset=195),n)} · 點圖另開放大</figcaption></figure>'
def card(i,label,t,q,a):
 return f'<article class="q q-pr" id="{i}"><header class="qh"><span class="qn">{label}</span><span class="qtag">{t}</span><button class="mark" title="標記還不熟" aria-label="標記{label}">☆</button></header><div class="qtext">{q}</div><details class="sol"><summary>展開答案與詳解</summary><div class="exp"><p>{a}</p></div></details></article>'
titles=[t for t,_ in units]+['用題目學會植物學']
files=[f'u6-{i}.html' for i in range(1,12)]+['u6題.html']
def links(pre='',idx=False):
 return ''.join(f'<li><a href="{pre}{f}"><{tag}>{f[1:-5]}</{tag}> {t}'+(f'<em>{n} 題</em>' if idx else '')+'</a></li>' for f,t,n in zip(files,titles,counts+[74]) for tag in ['b' if idx else 'span'])
nav='<div class="nch">第6單元　植物學</div><ul>'+links()+'<li><a href="../mindmap/bio6.html">植物學心智圖</a></li></ul>'
def patch(p,marker,content,tag):
 s=Path(p).read_bytes().decode()
 start=f'<!-- bio6-{tag} START -->';end=f'<!-- bio6-{tag} END -->'
 s=re.sub(re.escape(start)+'.*?'+re.escape(end),'',s,flags=re.S)
 assert s.count(marker)==1,marker
 Path(p).write_bytes(s.replace(marker,marker+start+content+end).encode())
patch('biology/index.html','<!-- u5-nav END -->',nav,'nav')
patch('biology/index.html','<!-- u5-index END -->','<section class="chcard"><h2>第6單元<br><span>植物學</span></h2><ul>'+links(idx=True)+'<li><a href="../mindmap/bio6.html">植物學心智圖</a></li></ul></section>','index')
patch('index.html','<!-- u5-home END -->','<details><summary>第6單元　植物學<em>12</em></summary><ul>'+links('biology/')+'</ul></details>','home')
patch('index.html','<a href="mindmap/bio5.html"><span>第5單元</span>演化</a></li>','<li><a href="mindmap/bio6.html"><span>第6單元</span>植物學</a></li>','map')
patch('mindmap/index.html',re.search('<a href="bio5.html".*?</a>',read('mindmap/index.html'))[0],'<a href="bio6.html" style="--k:#177245"><b>生</b><span><strong>生物 第6單元　植物學</strong><small>組織與器官 · 水與養分 · 生殖 · 激素 · 環境 · 探究</small></span><i>開啟 →</i></a>','index')
for path,pairs in [('index.html',[('6 個單元 · 39 份講義','7 組 · 51 個頁面（含題學）'),('14 張單元樹狀圖','15 張單元樹狀圖'),('生物<em>3</em>','生物<em>4</em>')]),('biology/index.html',[('共 37 份講義','第 6 單元另收 78 道原題與 74 道題學，原題圖文保留掃描，經典演練為自行推導。舊版統計共 37 份講義')])]:
 s=Path(path).read_bytes().decode()
 for a,b in pairs:
  if b not in s:s=s.replace(a,b)
 if path=='biology/index.html':
  s=''.join(line.replace(chr(13)+chr(10),chr(10)) if 'bio6-' in line or '第 6 單元另收' in line else line for line in s.splitlines(True))
 Path(path).write_bytes(s.encode())
for f,pre in [('index.html',''),('biology/index.html','../')]:
 if 'rel="icon"' not in read(f):patch(f,'<head>',f'<link rel="icon" href="{pre}favicon.svg">','icon')
shell=re.sub('<style id="individual-unit">.*?</style>','',read('biology/u5題.html'),flags=re.S)
shell=re.sub('<ul class="subtoc">.*?</ul>','',shell,flags=re.S).replace(' class="on"','').replace('<!-- u5-nav END -->',nav)
shell=re.sub('<p class="source-note">.*?</p>','',shell)
css=read(SRC/'individual-unit.css')+"""
.content .fig img{width:100%;height:auto;max-width:100%;cursor:zoom-in}.content .fig{margin:1rem auto;max-width:710px}
.content figcaption,.trail{color:#40685b;font-size:.92rem}.trail a,.content a{color:#126849;text-decoration:underline}
.content .diagram{display:block;width:100%;max-width:520px;margin:1rem auto}.content .section{scroll-margin-top:60px}
.content table{width:100%;table-layout:fixed}.content td,.content th{white-space:normal;overflow-wrap:anywhere;padding:.5rem}
.content .source-originals{padding:12px;background:#eeeae1;border-radius:10px}.content summary{cursor:pointer}
.content .qtag{white-space:normal}.content .qh{flex-wrap:wrap}.content .qtext{overflow-wrap:anywhere}
.only-marked .study:not(:has(.marked)),.only-marked .context{display:none}
"""
def page(i,body,toc,cnt):
 f=files[i];uid=f[1:-5];title=titles[i]
 s=shell.replace('</head>','<style>'+css+'</style></head>')
 s=re.sub('<title>.*?</title>',f'<title>{uid} {title}｜生物</title>',s)
 sub='<ul class="subtoc">'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in toc)+'</ul>'
 s=s.replace(f'<a href="{f}"><span>{uid}</span> {title}</a>',f'<a class="on" href="{f}"><span>{uid}</span> {title}</a>'+sub)
 prev=files[i-1] if i else 'u5題.html'
 nxt=files[i+1] if i<11 else '../mindmap/bio6.html'
 main=f'<main class="main"><header class="uh"><div class="crumb"><a href="index.html">生物目錄</a> ／ 第6單元　植物學</div><h1><span class="uid">{uid}</span>{title}</h1><div class="tools"><span class="cnt">{cnt}</span><button id="openAll">全部展開答案</button><button id="closeAll">全部收起</button><button id="onlyMarked">只看☆標記題</button></div></header><div class="content authored-unit">{body}</div><div class="pager"><a href="{prev}">← {titles[i-1] if i else "用題目學會演化"}</a><a href="{nxt}">{titles[i+1] if i<11 else "植物學心智圖"} →</a></div></main>'
 write('biology/'+f,re.sub('<main.*?</main>',lambda _:main,s,flags=re.S))

tables=[
'細胞／成熟狀態／功能|篩管分子／活，無核／運蔗糖|伴細胞／活，有核／支援篩管|導管、管胞／死，有壁孔／輸水及離子|纖維／多已死亡／支撐',
'器官／單子葉常見／雙子葉常見|根／中央有髓／中央木質部放射|莖／管束散生／管束環列|葉／平行脈／網狀脈',
'動力／來源／辨識線索|根壓／水滲入／切口溢液|毛細現象／內聚與附著／細管液面升高|蒸散拉力／葉面蒸發／導管負壓',
'篩管／供應端／需求端|蔗糖／裝入／卸出|水／滲入／可回木質部|膨壓／較高／較低',
'構造／來源／典型套數|種皮／珠被／2n|胚／卵＋精／2n|胚乳／兩極核＋精／3n|果皮／子房壁／2n',
'例子／伸長或保護構造／子葉|菜豆／下胚軸／出土|豌豆／上胚軸／留土|玉米／芽鞘／留土',
'激素／線索／效果|生長素／嫩芽／促莖伸長|吉貝素／吸水的胚／促萌發|細胞分裂素／根尖／促分裂|離層酸／乾旱／關氣孔|乙烯／熟果／催熟',
'夜間處理／短日植物／長日植物|連續長夜／開花／受抑|中途紅光／受抑／開花|紅後補遠紅／恢復開花／恢復受抑',
'材料／觀察重點／證據|香蕉／儲藏／碘染藍黑|西洋芹／厚角／角隅加厚|梨／石細胞／壁厚腔小',
'判讀／先找／再確認|根切片／中柱／木韌排列|日長圖／橫軸單位／五成開花交點',
'處理／變動項／應控制|遮光／受光部位／帽重與苗齡|接菌／菌株組合／鹽度與時間|追蹤碳／處理葉／照度與時間']
def table(j):
 rows=tables[j].split('|')
 return '<table>'+''.join('<tr>'+''.join(f'<{tag}>{v}</{tag}>' for v in row.split('／'))+'</tr>' for n,row in enumerate(rows) for tag in ['th' if not n else 'td'])+'</table>'
# 線條依各圖生理方向繪製
def diagram(j):
 labels=['薄壁 厚角 厚壁','根冠 分生區 延長區 成熟區','根 葉脈 葉肉 大氣','裝糖 吸水增壓 質流 卸糖','孢子體 孢子 配子體 配子','吸水 胚根穿出 幼苗','胚 吉貝素 糊粉層 水解酶','連續暗期 紅光打斷','操縱變因 測量結果','短日 長日','標記葉 莖 新葉'][j].split()
 def tx(x,y,t):return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="15" fill="#174d41">{t}</text>'
 def path(d,c='#247f69',w=3):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
 art=''
 if j==0:
  for k,x in enumerate([60,180,300]):
   art+=f'<rect x="{x-30}" y="12" width="60" height="54" rx="12" fill="#e2f3df" stroke="#856244" stroke-width="{[2,3,13][k]}"/>'+tx(x,94,labels[k])
  for x in [157,203]:
   for y in [19,59]:art+=f'<circle cx="{x}" cy="{y}" r="6" fill="#856244"/>'
 elif j==1:
  art+=path('M350 20H55Q-15 40 55 60H350')+path('M55 20V60M125 20V60M216 20V60')
  for x in range(70,125,10):art+=path(f'M{x} 20V60','#b07441',1)
  for x in range(226,350,14):art+=path(f'M{x} 20l8 -15M{x} 60l8 12','#247f69',2)
  for x,t in zip([31,90,170,280],labels):art+=tx(x,94,t)
 elif j==7:
  for y,t in zip([22,70],labels):art+=tx(63,y+6,t)+path(f'M120 {y}H346','#384766',18)
  art+=path('M232 61V79','#e04d32',6)
 elif j==9:
  art+=path('M33 8V77H340','#66716d',2)+path('M40 13Q155 14 175 45T330 70')+path('M40 70Q125 70 153 43T330 13','#b6632e')+tx(93,34,'短日')+tx(270,34,'長日')+tx(185,97,'日照時數增加 →')
 else:
  n=len(labels);gap=360/n
  for k,t in enumerate(labels):
   x=(k+.5)*gap
   art+=f'<rect x="{x-gap/2+9}" y="24" width="{gap-18}" height="48" rx="12" fill="#d6eee5"/>'+tx(x,54,t)
   if k:art+=path(f'M{x-gap/2-9} 48h17l-6 -5m6 5l-6 5','#ae582b',2)
 return f'<svg class="diagram" role="img" aria-label="{"、".join(labels)}" viewBox="0 0 360 105">{art}</svg>'
def node(t,n,i,a):
 return dict(t=t,n=n+f'<p><a href="../biology/u6題.html#{a}">用題目學會 →</a></p>',href=f'../biology/{files[i]}#{a}')
extra={
1:'讀分支時，把手指從樹根往末端移動。遇到新性狀後才分出去的支系才共用它。依序追蹤胚、維管束、種子、花與果實，不要把現生苔蘚當作現生蕨類的祖先。',
4:'管胞兩端尖、端壁保留，水得經壁孔繞道。導管分子首尾相接，端壁穿孔讓水直接通過。壁孔是次生壁未覆蓋的部分，仍有初生壁等結構，與篩板上連通細胞質的篩孔要分清楚。',
5:'根冠外層磨損後由內側補充。分生區新細胞一部分補根冠，另一部分進入延長區，吸水使液泡增大，再分化。根毛會更新，所以最早長出的根毛不會永遠停在根尖附近。',
7:'單子葉莖雖通常沒有典型維管束形成層，也可能靠基本組織細胞增大而加粗，例如椰子。空腔可協助某些水生植物換氣。雙子葉幼莖表皮內側常以厚角組織加強支撐。',
8:'從外向內排一次。木栓層、木栓形成層、栓內層合稱周皮，往內還有殘留的皮層與韌皮部。跨過維管束形成層才到木質部。樹皮與木材的分界因此不等於肉眼看到的粗糙表面。',
10:'有些細菌能獨立固氮，根瘤菌則與特定宿主互利。每還原一個氮分子，課本反應式為 N₂＋8H⁺＋8e⁻＋16 ATP → 2NH₃＋H₂＋16 ADP＋16 Pi。ATP 是細胞供能的三磷酸腺苷，Pi 是無機磷酸。氨形成銨離子後可用來合成胺基酸。',
11:'跟一個離子走一次。先由根毛或皮層的運輸蛋白吸收，經原生質絲向內，再從中柱活細胞釋入木質部。離子可逆電化學梯度運送，能量主要來自呼吸；水則被動移動。'.replace('；','，'),
13:'保衛細胞吸水的關鍵在水勢。鉀等溶質增加先降低水勢，水進入後既稀釋溶液也升高膨壓。最後水勢達平衡，並不表示細胞內外溶質等濃。',
16:'扦插把枝條剪下後生根，壓條先讓枝條連著母株生根再分離，嫁接則把接穗與砧木的形成層對準。嫁接後接穗和砧木仍各自保有基因型。',
17:'蘚類如土馬騌，苔類如地錢。地錢葉狀體的氣孔狀開口沒有一般保衛細胞的開關功能。蕨類可在葉背看見孢子囊堆，蘇鐵和松柏則有毬果。裸子植物種子內主要營養組織來自單倍體雌配子體，別套用被子植物的三倍體胚乳。',
18:'同一朵花或同株不同花傳粉屬自花授粉，不同植株間是異花授粉。雄蕊有花絲和花藥，雌蕊由柱頭、花柱和子房構成。花藥內常有四個花粉囊，胚珠外層珠被留有珠孔，花粉管常由這裡進入。',
19:'先數花，再數單朵花的子房。番茄由一朵花的一個子房形成單生果；草莓由一朵花的多個離生子房集合；鳳梨由整個花序的多朵花共同形成。'.replace('；','。'),
24:'吉貝素可由發育中的胚、根與幼葉等產生。葡萄果梗節間拉長後，果粒排列較鬆，有助通風。細胞分裂素促進核酸和蛋白質合成並延緩葉綠素分解，這也能說明受處理葉片吸引養分的現象。',
26:'切掉根冠會暫時破壞重力感受，等根冠再生才可能恢復正常向地反應。比較處理組時要記錄觀察時間，避免把恢復後的結果誤判成根冠無用。',
28:'菠菜等長日植物偏短夜，菊花等短日植物偏長夜，番茄等日中性植物達到適當發育階段即可開花。光敏素也影響萌發和幼苗轉綠。圖中萵苣種子最後照紅光的組別發芽率接近百分之百，補遠紅光後下降，未必降到零。',
30:'受病原刺激後，局部可產生抗菌物質並沉積木質素等加強屏障。水楊酸甲酯等揮發性訊號可影響鄰株。蟲害則可誘導茉莉酸途徑，讓蛋白酶抑制物降低昆蟲消化能力，與利用寄生蜂的間接防禦不同。'}
tree=node('第6單元 植物學','先看構造如何解決生活問題，再用實驗驗證機制。',0,'s1')
tree['c']=[]
quiz='<p>先讀示範題，想好推理再展開。換你試時先遮住答案，卡住就點 ☆，下次用「只看標記題」重做。</p>'
qtoc=[];pos=0;g=0
for i,(title,rows) in enumerate(units):
 a,b=pages[i]
 draw_at=[1,0,2,0,1,0,1,2,1,1,1][i]
 body='';toc=[]
 branch=node(f'6-{i+1} {title}',rows[0][2],i,f's{g+1}');branch['c']=[];tree['c'].append(branch)
 qtoc.append((f's{g+1}',title))
 for r,(ps,t,x,y,d,da,e,ea) in enumerate(rows):
  g+=1;anchor=f's{g}';toc.append((anchor,t))
  branch['c'].append(node(t,y,i,anchor))
  heading=f'<h2 class="section" id="{anchor}">{g}　{t}</h2>'
  trail=f'<a href="../mindmap/bio6.html?focus={g}">心智圖定位</a>'
  body+=f'<section class="study">{heading}<p class="trail">PDF {ps} · {trail}　<a href="u6題.html#{anchor}">同觀念題組</a></p><p>{x}</p>'
  if r==draw_at:body+=diagram(i)
  body+=f'<aside class="box box-concept"><div class="box-h">抓住關鍵</div><p>{y}</p></aside>'
  body+=''.join(fig('f',n,t) for n in map(int,ps.split(',')) if n in boxes and n!=15)
  if g in extra:body+='<div class="analogy"><b>再推一步</b>　'+extra[g]+'</div>'
  if i==1 and r==4:body+=fig('f',15,'葉片橫切與葉脈')
  if r==len(rows)-1:body+=table(i)
  body+=f'<details class="pre"><summary>隨堂想想　{e}</summary><div class="pre-body">{ea}</div></details></section>'
  quiz+=f'<section class="study">{heading}<p class="trail"><a href="{files[i]}#{anchor}">回到 6-{i+1} 講義</a>　{trail}</p><aside class="box box-concept"><div class="box-h">先想一想</div><p>{x}</p></aside>'
  if r==draw_at:quiz+=diagram(i)
  quiz+=card(f'p{2*g-1}',f'示範 {g}',t,d,da)+card(f'p{2*g}',f'換你試 {g}',t,e,ea)+'</section>'
 toc.append(('original','原題與詳解'))
 body+='<h2 class="section" id="original">原題與詳解</h2><p>'+('題組未附簡答，以下依圖文推導。' if i<9 else '答案依 PDF 第 58 頁簡答，推理另行整理。')+'先看原圖的題幹、選項與標線，再按題號展開。</p>'
 if i==7:body+='<p>原頁題頭印 1～5，實際只列第 1～4 題。</p>'
 shown=set()
 for num,(ps,t,ans) in enumerate(answers[pos:pos+counts[i]],1):
  refs=[]
  for n in map(int,ps.split(',')):
   k='h' if i==10 and n==52 else 'q'
   if n not in shown:
    body+=f'<div id="pdf{n}">'+fig(k,n,'原題與選項')+'</div>';shown.add(n)
   refs.append(f'<a href="#pdf{n}">PDF {n} 原題</a>')
  body+=card('check-'+str(num),f'原題 {num}',t,stems[pos+num-1]+'<br>'+'　'.join(refs),ans)
 pos+=counts[i]
 body+='<details class="source-originals"><summary>逐頁核對原講義</summary>'+''.join(fig('p',n,'完整講義版面') for n in range(a,b+1))+'</details>'
 page(i,body,toc,f'原題 {counts[i]} 題 · PDF {a}～{b}')
assert g==37
page(11,quiz,qtoc,'74 題 · 示範 37 ＋ 換你試 37')
template=read('mindmap/bio5.html').split('MindMap.render(')[0].replace('第5單元 演化','第6單元 植物學').replace('第5單元　演化','第6單元　植物學')
write('mindmap/bio6.html',template+'MindMap.render('+json.dumps(tree,ensure_ascii=False)+""");
const focusId=new URLSearchParams(location.search).get('focus');
const leaf=document.querySelectorAll('.nd:not(.br)')[Number(focusId)-1];
if(leaf){
 let parent=leaf.previousElementSibling;
 while(parent&&!parent.classList.contains('br'))parent=parent.previousElementSibling;
 parent.querySelector('.tg').click();
 leaf.click();
}
</script></body></html>""")
print(pos,g)
