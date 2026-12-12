# -*- coding: utf-8 -*-
# 補充圖解：key -> HTML，附加在詳解最前面。SVG 只用 currentColor。
S = 'fill="none" stroke="currentColor" stroke-width="1.5"'
T = 'fill="currentColor" font-size="12"'

def svg(w, h, body):
    return '<svg viewBox="0 0 %d %d" width="%d" style="max-width:100%%;height:auto" role="img">%s</svg>' % (w, h, w, body)

EX = {}

# F-t 圖面積（例3）
EX['a_ex3'] = '<p><b>圖解：面積＝衝量</b></p>' + svg(300, 170,
  '<line x1="30" y1="100" x2="285" y2="100" %s/><line x1="30" y1="10" x2="30" y2="160" %s/>' % (S, S) +
  '<polygon points="30,100 30,20 130,100" fill="currentColor" fill-opacity=".15" stroke="currentColor"/>'
  '<polygon points="130,100 160,130 130,130" fill="currentColor" fill-opacity=".35" stroke="currentColor"/>'
  '<text x="45" y="85" %s>t 軸上方面積為正</text><text x="140" y="148" %s>下方為負</text>' % (T, T) +
  '<text x="270" y="115" %s>t</text><text x="8" y="20" %s>F</text>' % (T, T))

# 彈跳（例5）steps
EX['a_ex5'] = ('<div class="steps">'
  '<div class="st">① 取向上為正。觸地前 v＝−20 m/s，p＝2×(−20)＝−40。</div>'
  '<div class="st">② 反彈後 v＝＋10 m/s，p＝＋20。</div>'
  '<div class="st">③ Δp＝(＋20)−(−40)＝＋60：兩個動量<b>反向</b>，要相加，不是相減 20。' +
  svg(260, 90, '<line x1="130" y1="45" x2="30" y2="45" %s/><text x="30" y="35" %s>p₀＝−40</text>' % (S, T) +
     '<line x1="130" y1="45" x2="190" y2="45" %s/><text x="150" y="35" %s>p＝＋20</text>' % (S, T) +
     '<text x="60" y="78" %s>Δp＝p−p₀＝60（向上）</text>' % T) + '</div>'
  '<div class="st">④ 平均合力＝60÷0.05＝1200 N；正向力 N＝1200＋mg＝1220 N（要加回重力）。</div></div>')

# A-6 梯形
EX['a_h6'] = '<p><b>圖解：F(t) 由 −2 線性升到 10</b></p>' + svg(300, 170,
  '<line x1="30" y1="110" x2="285" y2="110" %s/><line x1="30" y1="10" x2="30" y2="160" %s/>' % (S, S) +
  '<polygon points="30,125 30,110 240,110 240,20" fill="currentColor" fill-opacity=".12" stroke="none"/>'
  '<line x1="30" y1="125" x2="240" y2="20" %s/>' % S +
  '<text x="5" y="130" %s>−2</text><text x="245" y="20" %s>10 (t＝3)</text>' % (T, T) +
  '<text x="80" y="95" %s>梯形面積＝(−2＋10)/2×3＝12 N·s</text>' % T)

# 例6 最高點爆炸 steps
EX['c_ex6'] = ('<div class="steps">'
  '<div class="st">① 最高點只剩水平速度 24 m/s，爆炸前總動量 3m×24。</div>'
  '<div class="st">② 小塊（m）原路返回，速度 −24；設大塊（2m）速度 v。</div>'
  '<div class="st">③ 水平動量守恆：72m＝2m·v−24m ⇒ v＝48 m/s。' +
  svg(300, 100, '<line x1="20" y1="70" x2="290" y2="70" %s/>' % S +
     '<circle cx="80" cy="30" r="5" fill="currentColor"/><text x="70" y="20" %s>最高點</text>' % T +
     '<circle cx="80" cy="70" r="3" fill="currentColor"/><text x="60" y="90" %s>發射 0</text>' % T +
     '<circle cx="130" cy="70" r="3" fill="currentColor"/><text x="90" y="55" %s>小塊 43.2 往回</text>' % T +
     '<circle cx="250" cy="70" r="3" fill="currentColor"/><text x="200" y="90" %s>大塊 129.6</text>' % T) + '</div>'
  '<div class="st">④ 質心不受爆炸影響，仍落在 86.4 m：(2×129.6＋1×0)/3＝86.4 ✔。</div></div>')

# 例3 人在台車上走
EX['c_ex3'] = ('<div class="steps">'
  '<div class="st">① 系統（人＋車）水平外力 0，原本靜止 ⇒ 質心不動。</div>'
  '<div class="st">② 人相對車走 3 m，車反向退 x，人對地只走 3−x。' +
  svg(300, 90, '<rect x="40" y="40" width="160" height="14" %s/>' % S +
     '<circle cx="60" cy="32" r="6" fill="currentColor"/><line x1="66" y1="32" x2="186" y2="32" %s/>' % S +
     '<text x="90" y="22" %s>人相對車 3 m</text><text x="40" y="76" %s>車退 x，人對地 3−x</text>' % (T, T)) + '</div>'
  '<div class="st">③ 質心不動：40(3−x)＝60x ⇒ x＝1.2 m。</div></div>')

# 例4 二維碰撞向量
EX['c_ex4'] = ('<div class="steps">'
  '<div class="st">① 兩方向分開守恆。撞前 x：200×2−300×9＝−2300（向東為正），y：0。</div>'
  '<div class="st">② 丁質量 100 kg：x 方向 −2000＋100vx＝−2300 ⇒ vx＝−3；y：400＋100vy＝0 ⇒ vy＝−4。' +
  svg(200, 150, '<line x1="100" y1="20" x2="100" y2="130" %s/><line x1="20" y1="75" x2="180" y2="75" %s/>' % (S, S) +
     '<line x1="100" y1="75" x2="70" y2="115" %s/><text x="20" y="130" %s>(−3,−4)</text>' % (S, T) +
     '<text x="105" y="18" %s>北</text><text x="168" y="70" %s>東</text>' % (T, T)) + '</div>'
  '<div class="st">③ |v|＝√(9＋16)＝5 m/s，南偏西 37°（3-4-5 三角形）。</div></div>')

# 例9 爆炸質心
EX['b_ex9'] = ('<div class="steps">'
  '<div class="st">① 爆炸力是內力：兩塊都在空中時，質心照舊做上拋運動 Y＝30t−5t²。</div>'
  '<div class="st">② 5 s 時質心 V＝−20 m/s、Y＝25 m；大塊（3 份）在地面，高度 0。</div>'
  '<div class="st">③ 高度：3·0＋2h＝5·25 ⇒ h＝62.5 m；速度：3(−30)＋2v＝5(−20) ⇒ v＝−5 m/s。' +
  svg(240, 120, '<line x1="20" y1="105" x2="220" y2="105" %s/>' % S +
     '<circle cx="80" cy="105" r="5" fill="currentColor"/><text x="40" y="95" %s>大塊 0 m</text>' % T +
     '<circle cx="130" cy="45" r="5" fill="currentColor"/><text x="140" y="45" %s>質心 25 m</text>' % T +
     '<circle cx="180" cy="15" r="5" fill="currentColor"/><text x="130" y="12" %s>小塊 62.5 m</text>' % T) + '</div>'
  '<div class="st">④ 質心恰在兩塊之間，離質量大的一方近：(3×0＋2×62.5)/5＝25 ✔。</div></div>')

# 球＋棒質心
EX['b_1b'] = '<p><b>圖解（以球心為原點）</b></p>' + svg(320, 80,
  '<circle cx="40" cy="40" r="22" %s/><rect x="62" y="36" width="240" height="8" %s/>' % (S, S) +
  '<text x="30" y="44" %s>球</text><text x="170" y="30" %s>棒質心：離球心 66 cm</text>' % (T, T) +
  '<line x1="40" y1="52" x2="40" y2="70" %s/><text x="45" y="72" %s>0</text>' % (S, T) +
  '<line x1="52" y1="52" x2="52" y2="70" %s/><text x="56" y="72" %s>質心 13.2</text>' % (S, T))

# 質心一維（例3）
EX['b_2'] = ('<div class="steps"><div class="st">① 質心速度＝位置變化÷時間，也等於各質點速度的質量加權平均。</div>'
  '<div class="st">② 0 s：X＝(2·3＋3·(−12))/5＝−6；2 s：X＝(2·1＋3·(−4))/5＝−2。ΔX/Δt＝(−2−(−6))/2＝＋2 m/s。</div>'
  '<div class="st">③ 驗算：(2·(−1)＋3·4)/5＝2 ✔。</div></div>')

# 例2 光滑曲面
EX['c_ex2'] = ('<div class="steps">'
  '<div class="st">① 水平外力 0 ⇒ 水平動量守恆（鉛直不守恆，不要用）。</div>'
  '<div class="st">② 最高點：木塊相對曲面靜止 ⇒ 兩者同速 V：mv＝(m＋M)V。</div>'
  '<div class="st">③ 力學能守恆（光滑）：½mv²＝½(m＋M)V²＋mgh ⇒ h＝Mv²/[2g(m＋M)]。</div>'
  '<div class="st">④ 易錯：不能寫 ½mv²＝mgh——曲面也分走了動能。</div></div>')

# 例1 跳車
EX['c_ex1'] = ('<div class="steps">'
  '<div class="st">① 取向東為正，總動量(40＋80)×2＝240。</div>'
  '<div class="st">② 第 (3) 題：人相對「車」(跳前的車速 2) 向前 2 ⇒ 人對地 4：160＋80V＝240 ⇒ V＝1。</div>'
  '<div class="st">③ 第 (5) 題：人相對「跳後的車」向前 2 ⇒ 人對地 V＋2：40(V＋2)＋80V＝240 ⇒ V＝4/3。</div>'
  '<div class="st">④ 速度一律換成對地再代入守恆式；先看清相對哪個車。</div></div>')

# 例3 d 角動量
EX['d_ex3'] = '<p><b>圖解：丁為圓周最低點，d＝丁到速度線的垂直距離</b></p>' + svg(260, 190,
  '<circle cx="130" cy="95" r="70" %s/><circle cx="130" cy="95" r="3" fill="currentColor"/>' % S +
  '<circle cx="130" cy="165" r="4" fill="currentColor"/><text x="138" y="182" %s>丁</text>' % T +
  '<line x1="30" y1="25" x2="230" y2="25" stroke-dasharray="4" %s/><text x="200" y="20" %s>甲：d＝2R</text>' % (S, T) +
  '<text x="20" y="100" %s>丙：d＝R</text><text x="110" y="92" %s>O</text>' % (T, T))

# 單擺
EX['d_ex4'] = ('<div class="steps">'
  '<div class="st">① 高度差：擺線與鉛直夾 37°，比水平位置低 Lcos37°＝0.8L ⇒ mv²/2＝0.8mgL ⇒ v＝√(1.6gL)。</div>'
  '<div class="st">② 速度⊥擺線：L＝mvL。</div>'
  '<div class="st">③ 力矩：張力過 O 無力矩；重力力臂 Lsin37°＝0.6L ⇒ τ＝0.6mgL＝ΔL/Δt。</div>'
  '<div class="st">④ 徑向：T−mgcos37°＝mv²/L＝1.6mg ⇒ T＝2.4mg。</div></div>')

# 拉繩
EX['d_b1'] = ('<div class="steps">'
  '<div class="st">① 繩拉力過小洞（連心力）⇒ 對洞力矩 0 ⇒ 角動量守恆：mvr＝mv′(r−d)。</div>'
  '<div class="st">② v′＝vr/(r−d)，速率變大。</div>'
  '<div class="st">③ 光滑桌面，手作功＝動能增量：W＝½mv′²−½mv²。' +
  svg(200, 100, '<circle cx="100" cy="50" r="40" stroke-dasharray="4" %s/><circle cx="100" cy="50" r="22" %s/>' % (S, S) +
     '<circle cx="100" cy="50" r="3" fill="currentColor"/><text x="70" y="95" %s>r → r−d</text>' % T) + '</div></div>')

# 例7 變力
EX['a_ex7'] = '<p><b>圖解：水轉彎，Δv 的大小</b></p>' + svg(220, 120,
  '<line x1="110" y1="20" x2="40" y2="90" %s/><line x1="110" y1="20" x2="180" y2="90" %s/>' % (S, S) +
  '<text x="70" y="15" %s>|Δv|＝2v·sin(θ/2)，θ＝120°</text>' % T)

# 例3 質心速度+dh
EX['c_h4'] = ('<div class="steps"><div class="st">① 質心不動：Σm·(對地位移)＝0。</div>'
  '<div class="st">② 設 2m 人向右走到右端，3m 人向左走到左端，車向右 d。</div>'
  '<div class="st">③ 2m(L＋d)＋3m(−L＋d)＋Md＝0 ⇒ d＝mL/(M＋5m)（正＝向右）。</div></div>')
