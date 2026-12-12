REVIEW.questions("phys6", [
{id:"phys6-002", node:"p6-momentum", lv:3, src:"自編", type:"single",
 stem:`甲、乙兩物體質量比 m<sub>甲</sub>：m<sub>乙</sub> ＝ 1：4，動量大小<b>相同</b>，則動能比 K<sub>甲</sub>：K<sub>乙</sub> ＝ ？`,
 opts:["1：4","1：2","1：1","2：1","4：1"], ans:"E",
 sol:`<p>關鍵：K ＝ p²/(2m)。</p><p>p 相同 ⇒ K 與 m 成反比 ⇒ K<sub>甲</sub>：K<sub>乙</sub> ＝ 4：1。</p><p>易錯：誤用 K ＝ ½mv² 以為質量大者動能大；動量相同時，質量小者速度大得多（v ∝ 1/m），動能反而大。</p><p>反過來，若<b>動能</b>相同，則 p ＝ √(2mK) ∝ √m，動量比 1：2。</p>`, tags:["易錯"]},
{id:"phys6-003", node:"p6-momentum", lv:3, src:"自編", type:"fill",
 stem:`質量 2 kg 的質點以速率 5 m/s 作等速圓周運動。<br>(1) 運動半個圓周，動量變化量大小為何？<br>(2) 運動 1/4 圓周，動量變化量大小為何？`,
 ans:"(1) 20 kg·m/s　(2) 10√2 ≈ 14.1 kg·m/s",
 sol:`<p>動量是向量，速率不變不代表動量不變。</p><p>(1) 半圈：速度由 +v 變 −v，|Δp| ＝ 2mv ＝ 2×2×5 ＝ <b>20</b>。</p><p>(2) 1/4 圈：速度方向轉 90°，Δp ＝ p₂ − p₁，兩向量等長且互相垂直，|Δp| ＝ √2·mv ＝ √2×10 ＝ <b>10√2 ≈ 14.1</b>。</p><p>整圈 Δp ＝ 0。</p>`},
{id:"phys6-006", node:"p6-impulse", lv:3, src:"自編", type:"fill",
 stem:`質量 2 kg 的物體在光滑水平面上以 +1 m/s 運動。受一水平力，F–t 圖：0～2 s 為 +10 N，2～4 s 為 −5 N。求 4 s 末的速度（含方向）。`,
 ans:"+6 m/s",
 sol:`<p>衝量 ＝ 面積（t 軸下方為負）：J ＝ 10×2 ＋ (−5)×2 ＝ 20 − 10 ＝ 10 N·s。</p><p>mv′ − mv ＝ J ⇒ 2v′ − 2 ＝ 10 ⇒ v′ ＝ <b>+6 m/s</b>（與原方向相同）。</p><p>易錯：忘了加初動量，只算 J/m ＝ 5 m/s。</p>`},
{id:"phys6-009", node:"p6-bounce", lv:2, src:"自編", type:"fill",
 stem:`0.2 kg 的球以 8 m/s 水平撞牆，以 6 m/s 反彈，接觸時間 0.01 s。求球受牆的平均作用力大小。`,
 ans:"280 N",
 sol:`<p>取反彈方向為正：Δp ＝ 0.2×6 − 0.2×(−8) ＝ 1.2 ＋ 1.6 ＝ 2.8 kg·m/s。</p><p>F ＝ Δp/Δt ＝ 2.8/0.01 ＝ <b>280 N</b>（方向與反彈方向相同）。</p><p>易錯：把 8 與 6 相減得 Δp ＝ 0.4，忽略方向相反。</p>`},
{id:"phys6-010", node:"p6-bounce", lv:3, src:"自編", type:"fill",
 stem:`光滑鉛直牆面前，0.5 kg 的球以 10 m/s 的速率入射，入射方向與牆面的法線夾 60°；球以同樣速率、對稱方向（與法線夾 60°）彈離，接觸時間 0.05 s。求牆對球的衝量大小、方向與平均力。`,
 ans:"衝量 5 N·s，垂直牆面向外；平均力 100 N",
 sol:`<div class="steps"><div class="st">分解：平行牆面的速度分量不變（光滑，無摩擦），只有<b>垂直牆面</b>分量反向。</div><div class="st">垂直分量 v⊥ ＝ 10cos60° ＝ 5 m/s，由 −5 變 +5。<br>Δp ＝ 0.5×(5 − (−5)) ＝ <b>5 kg·m/s</b>，方向垂直牆面向外。</div><div class="st">F ＝ 5/0.05 ＝ <b>100 N</b>。<br>易錯：直接用 10 m/s 算成 10 N·s，忘了只有法線分量變。</div></div>`},
{id:"phys6-013", node:"p6-ngmg", lv:2, src:"自編", type:"fill",
 stem:`0.4 kg 的球以 5 m/s 垂直落地，以 3 m/s 反彈，接觸 0.1 s，g ＝ 10 m/s²。求地面對球的平均作用力。若忽略重力，會得到多少？`,
 ans:"36 N；忽略重力得 32 N",
 sol:`<p>取向上為正：(N − mg)Δt ＝ m(3 − (−5)) ＝ 0.4×8 ＝ 3.2。</p><p>N − 4 ＝ 32 ⇒ N ＝ <b>36 N</b>。忽略 mg 得 32 N，誤差約 11%，因 Δt ＝ 0.1 s 並不「極短」。</p>`},
{id:"phys6-014", node:"p6-ngmg", lv:3, src:"自編", type:"fill",
 stem:`2 kg 的鐵球由 1.8 m 高自由落下（g ＝ 10），陷入沙中 0.09 m 才停（沙的阻力視為定力）。用衝量觀念求沙的平均阻力。`,
 ans:"420 N",
 sol:`<p>落到沙面速率 v ＝ √(2×10×1.8) ＝ 6 m/s。</p><p>沙中等減速，平均速率 3 m/s，停下時間 t ＝ 0.09/3 ＝ 0.03 s。</p><p>(F − mg)t ＝ mv ⇒ F ＝ 20 ＋ 2×6/0.03 ＝ 20 ＋ 400 ＝ <b>420 N</b>。</p><p>檢驗（能量）：mg(h＋d) ＝ Fd ⇒ 20×1.89 ＝ 37.8 ＝ 420×0.09 ✔。</p>`},
{id:"phys6-017", node:"p6-cm-earthmoon", lv:2, src:"自編", type:"single",
 stem:`地球質量約為月球的 81 倍，地月距離約 3.84×10⁵ km，地球半徑約 6400 km。地月系統質心位於？`,
 opts:["地心","距地心約 470 km","距地心約 4700 km，在地球內部","距地心約 4.7×10⁴ km，在地球外","地月連線中點"],
 ans:"C",
 sol:`<p>質心距地心 d ＝ m<sub>月</sub>/(m<sub>地</sub>＋m<sub>月</sub>) × 3.84×10⁵ ＝ 3.84×10⁵/82 ≈ <b>4700 km</b> &lt; 6400 km，在地球內部。</p><p>所以地、月其實都繞這個質心轉，地球會「晃動」。</p>`},
{id:"phys6-018", node:"p6-cm-earthmoon", lv:3, src:"自編", type:"single",
 stem:`遠方有雙星，質量 3m 與 m，相距 L，只受彼此萬有引力，各繞其質心作圓周運動。下列敘述何者正確？`,
 opts:["兩星軌道半徑相等","質量 3m 者軌道半徑為 3L/4","質量 3m 者速率是 m 者的 3 倍","兩星週期相同，質量 3m 者軌道半徑為 L/4","質量 3m 者向心力較大"],
 ans:"D",
 sol:`<p>質心在連線上，距離與質量成反比：3m 者半徑 r₁ ＝ L/4，m 者 r₂ ＝ 3L/4（A、B 錯）。</p><p>兩星始終與質心共線 ⇒ 角速度、週期相同。速率 v ＝ rω，故 v₁：v₂ ＝ 1：3（C 反了）。</p><p>向心力皆為相互引力，等大反向（E 錯）。</p>`, tags:["易錯"]},
{id:"phys6-020", node:"p6-cm-internal", lv:3, src:"自編", type:"fill",
 stem:`光滑水平面上，A（1 kg）與 B（2 kg）以輕彈簧相連，原本靜止。現對 A 施一水平定力 6 N，彈簧來回振動。求系統質心的加速度，及 3 s 內質心位移。`,
 ans:"a<sub>CM</sub> ＝ 2 m/s²；位移 9 m",
 sol:`<p>系統外力只有 6 N（彈簧力是內力，成對抵消）。</p><p>ΣF外 ＝ M a<sub>CM</sub> ⇒ a<sub>CM</sub> ＝ 6/3 ＝ <b>2 m/s²</b>，與彈簧如何伸縮無關。</p><p>x ＝ ½at² ＝ ½×2×9 ＝ <b>9 m</b>。</p><p>易錯：算 A 的加速度 6/1 或只算 B。A、B 各自的加速度會變動，但質心是固定 2 m/s²。</p>`},
{id:"phys6-026", node:"p6-cons-cond", lv:3, src:"自編", type:"multi",
 stem:`（多選）忽略空氣阻力，下列哪些情況的「系統總動量」守恆？`,
 opts:["光滑水平面上兩冰球碰撞，以兩球為系統","自由下落的球與地球，以球＋地球為系統","自由下落的球，以球為系統","木塊沿放在光滑水平面上的斜面下滑，以木塊＋斜面為系統","行星繞太陽，以行星為系統"],
 ans:"AB",
 sol:`<p>A ✔：外力（重力＋支持力）抵消，只剩內力。</p><p>B ✔：重力為系統內的萬有引力，成對內力。</p><p>C ✘：重力為外力。</p><p>D ✘：木塊下滑時鉛直方向有加速度，地面支持力 ≠ 總重，鉛直外力合力不為零；只有<b>水平</b>方向動量守恆（分方向守恆）。</p><p>E ✘：太陽引力為外力（行星動量方向不斷改變）；但對太陽的角動量守恆。</p>`, tags:["易錯"]},
{id:"phys6-037", node:"p6-L-def", lv:3, src:"自編", type:"fill",
 stem:`質量 2 kg 的質點沿直線 y ＝ 4 m 以 3 m/s 向 +x 方向等速運動。(1) 對原點 O 的角動量大小與方向？(2) 對點 (0, 1) 呢？(3) 質點由 x ＝ −5 運動到 x ＝ +5 的過程中 L 是否改變？`,
 ans:"(1) 24 kg·m²/s，順時針（−z）　(2) 18　(3) 不變",
 sol:`<p>p ＝ 2×3 ＝ 6 kg·m/s。L ＝ p·d。</p><p>(1) d ＝ 4 ⇒ L ＝ 24；質點在 O 上方向右走，對 O 是順時針（右手定則：−z，入紙面）。</p><p>(2) d ＝ 4 − 1 ＝ 3 ⇒ L ＝ 18。</p><p>(3) 運動中 d 與 p 都不變 ⇒ L 不變（x 位置無關，r sinθ ＝ d）。</p><p>易錯：用 r 當 d，以為 r 變大則 L 變大。</p>`},
{id:"phys6-041", node:"p6-L-ref", lv:3, src:"自編", type:"multi",
 stem:`（多選）關於質點的角動量，下列敘述何者正確？`,
 opts:["等速直線運動的質點，對任一固定點的角動量為定值","對某點角動量為零的質點，對其他任何點的角動量也為零","等速圓周運動的質點，對圓心的角動量為定值","等速圓周運動的質點，對圓周上某一點的角動量為定值","角動量的單位是 kg·m/s"],
 ans:"AC",
 sol:`<p>A ✔：d、p 皆不變。</p><p>B ✘：L ＝ 0 只代表直線通過該點，換點 d ≠ 0。</p><p>C ✔：r、v 垂直且大小不變，方向不變。</p><p>D ✘：對圓周上點 P，L ＝ L<sub>CM</sub> ＋ R×p，第二項隨質點位置而變。</p><p>E ✘：單位 kg·m²/s。</p>`},
{id:"phys6-043", node:"p6-Lc-central", lv:3, src:"自編", type:"multi",
 stem:`（多選）下列各情況中，質點對所指定的點 O，角動量守恆的有？`,
 opts:["衛星繞地球，O 為地心","自由落體的石塊，O 為離落下鉛直線 3 m 的地面上一點","繩穿小孔，桌面小球繞孔旋轉，O 為小孔","斜向拋射的石塊，O 為發射點","不受力的太空船作等速直線運動，O 為任一點"],
 ans:"ACE",
 sol:`<p>A ✔ 萬有引力連心；C ✔ 張力連心；E ✔ 無外力 ⇒ 無力矩（亦即 L ＝ p·d 為定值）。</p><p>B ✘：重力作用線距 O 3 m，力矩 ＝ mg×3 ≠ 0（石塊 L 逐漸增大）。</p><p>D ✘：重力對發射點有力矩 ⇒ L 改變。</p>`, tags:["易錯"]},
{id:"phys6-047", node:"p6-Lc-skater", lv:3, src:"自編", type:"fill",
 stem:`簡化模型：選手雙手各握 2 kg 的啞鈴（視為質點，軀幹慣性忽略），伸開時啞鈴距轉軸 0.9 m，轉速 2 rad/s；收攏後距轉軸 0.3 m。求收攏後角速度、轉動動能的變化。`,
 ans:"ω′ ＝ 18 rad/s；動能 6.48 J → 58.32 J（增加 51.84 J，變 9 倍）",
 sol:`<p>I ＝ Σmr²：前 2×(2×0.81) ＝ 3.24；後 4×0.09 ＝ 0.36 kg·m²。</p><p>L 守恆：3.24×2 ＝ 0.36×ω′ ⇒ ω′ ＝ <b>18 rad/s</b>（9 ＝ (0.9/0.3)²）。</p><p>K 前 ＝ ½×3.24×4 ＝ 6.48 J；K 後 ＝ ½×0.36×324 ＝ 58.32 J。K ＝ L²/2I，I 變 1/9 ⇒ K 變 9 倍，增加 <b>51.84 J</b> 由收手做功。</p>`},
{id:"phys6-048", node:"p6-Lc-planet", lv:2, src:"自編", type:"fill",
 stem:`某彗星近日點距太陽 0.5 AU，速率 60 km/s；遠日點距太陽 3.0 AU。求遠日點速率。`,
 ans:"10 km/s",
 sol:`<p>近、遠日點速度均垂直於 r，角動量守恆：r₁v₁ ＝ r₂v₂ ⇒ 0.5×60 ＝ 3.0×v₂ ⇒ v₂ ＝ <b>10 km/s</b>。</p>`},
{id:"phys6-049", node:"p6-Lc-planet", lv:3, src:"自編", type:"single",
 stem:`行星繞太陽作橢圓運動，遠日點距離是近日點距離的 3 倍（近日點 r₁）。以 G、太陽質量 M 表示，近日點速率 v₁ ＝ ？`,
 opts:["√(GM/r₁)","√(3GM/(2r₁))","√(2GM/r₁)","√(GM/(2r₁))","√(3GM/r₁)"], ans:"B",
 sol:`<div class="steps"><div class="st"><b>角動量</b>：r₁v₁ ＝ 3r₁v₂ ⇒ v₁ ＝ 3v₂。</div><div class="st"><b>能量</b>：½v₁² − GM/r₁ ＝ ½v₂² − GM/(3r₁)。代 v₂ ＝ v₁/3：½v₁²(1 − 1/9) ＝ GM/r₁ (1 − 1/3)。</div><div class="st">(4/9)v₁² ＝ (2/3)GM/r₁ ⇒ v₁² ＝ 3GM/(2r₁) ⇒ v₁ ＝ <b>√(3GM/(2r₁))</b>。</div></div><p>檢驗：圓軌道速率 √(GM/r₁)，近日點較快 ✔，且小於逃逸速率 √(2GM/r₁) ✔。</p>`},
{id:"phys6-051", node:"p6-Lc-area", lv:3, src:"自編", type:"fill",
 stem:`某行星橢圓軌道半長軸 a ＝ 4 AU、半短軸 b ＝ 3 AU，週期 T ＝ 8 年。求面積速率，以及近日點的速率。（橢圓面積 πab，焦距 c ＝ √(a²−b²)）`,
 ans:"面積速率 3π/2 ≈ 4.71 AU²/年；近日點速率 ≈ 6.96 AU/年",
 sol:`<div class="steps"><div class="st">克卜勒第二定律：面積速率定值 ＝ 軌道總面積/週期 ＝ π×4×3/8 ＝ <b>1.5π ≈ 4.71 AU²/年</b>。</div><div class="st">近日點距離 r₁ ＝ a − c ＝ 4 − √7 ≈ 4 − 2.646 ＝ 1.354 AU。</div><div class="st">近日點速度垂直 r，面積速率 ＝ ½r₁v₁ ⇒ v₁ ＝ 2×4.712/1.354 ≈ <b>6.96 AU/年</b>。<br>（遠日點 r₂ ≈ 6.646，v₂ ≈ 1.42，r₁v₁ ≈ r₂v₂ ✔。）</div></div>`},
{id:"phys6-052", node:"p6-impulse", lv:2, src:"講義", type:"fill",
 stem:`3 kg 物體靜止於光滑水平面，受水平力 6 N 共 5 s，求末速。`,
 ans:"10 m/s",
 sol:`<p>取力的方向為正，初動量 0，衝量全部變成動量：FΔt ＝ mv ⇒ 6×5 ＝ 3v ⇒ v ＝ <b>10 m/s</b>。</p><p>易錯：把 6 N 當成加速度，或忘了除以質量 3 kg。</p>`},
{id:"phys6-053", node:"p6-ftgraph", lv:3, src:"講義", type:"fill",
 stem:`2 kg 物體原本靜止在光滑水平面，受到水平力 F，F–t 圖如下：0～2 s 由 0 線性增至 10 N；2～4 s 維持 10 N；4～6 s 線性降回 0。求 3 s 與 6 s 時的速度。
<svg viewBox='0 0 380 190' width='340' style='max-width:100%;color:inherit'><line x1='40' y1='150' x2='350' y2='150' stroke='currentColor'/><line x1='40' y1='150' x2='40' y2='20' stroke='currentColor'/><path d='M40 150 L140 40 L240 40 L340 150' fill='currentColor' fill-opacity='.12' stroke='currentColor' stroke-width='2'/><text x='4' y='44' font-size='11' fill='currentColor'>10 N</text><text x='36' y='168' font-size='11' fill='currentColor'>0</text><text x='136' y='168' font-size='11' fill='currentColor'>2</text><text x='186' y='168' font-size='11' fill='currentColor'>3</text><text x='236' y='168' font-size='11' fill='currentColor'>4</text><text x='336' y='168' font-size='11' fill='currentColor'>6 s</text><text x='4' y='14' font-size='11' fill='currentColor'>F</text></svg>`,
 ans:"3 s：10 m/s；6 s：20 m/s",
 sol:`<div class="steps"><div class="st"><b>關鍵</b>：F–t 圖面積 ＝ 衝量，J ＝ Δp ＝ mv（初動量 0）。不能把 10 N 當全程恆力。</div><div class="st"><b>3 s</b>：0～2 s 三角形 ½×2×10 ＝ 10；2～3 s 長方形 1×10 ＝ 10；J ＝ 20 N·s ⇒ 2v ＝ 20 ⇒ <b>v ＝ 10 m/s</b>。</div><div class="st"><b>6 s</b>：三角形 10 ＋ 長方形（2～4 s）20 ＋ 三角形 10 ＝ 40 N·s ⇒ 2v ＝ 40 ⇒ <b>v ＝ 20 m/s</b>。<br>易錯：3 s 時長方形只取 1 s，不是 2 s。</div></div>`},
{id:"phys6-054", node:"p6-ngmg", lv:3, src:"講義", type:"fill",
 stem:`1 kg 的球從 5 m 高自由落下，彈回 1.8 m 高；接觸地面 0.1 s。g ＝ 10 m/s²。求接觸期間地面對球的平均正向力。`,
 ans:"170 N（向上）",
 sol:`<div class="steps"><div class="st">取向上為正。落地速度 −√(2×10×5) ＝ −10 m/s，彈起速度 ＋√(2×10×1.8) ＝ ＋6 m/s。<br>Δp ＝ 1×(6 − (−10)) ＝ 16 kg·m/s。</div><div class="st">接觸時球同時受向上的 N 與向下的重力 mg ＝ 10 N：<br>(N − 10)×0.1 ＝ 16。<svg viewBox='0 0 160 130' width='150' style='color:inherit'><circle cx='80' cy='65' r='14' fill='none' stroke='currentColor' stroke-width='2'/><line x1='80' y1='50' x2='80' y2='12' stroke='currentColor' stroke-width='2'/><polygon points='80,6 76,16 84,16' fill='currentColor'/><text x='88' y='20' font-size='11' fill='currentColor'>N</text><line x1='80' y1='80' x2='80' y2='108' stroke='currentColor' stroke-width='2'/><polygon points='80,114 76,104 84,104' fill='currentColor'/><text x='88' y='112' font-size='11' fill='currentColor'>mg</text></svg></div><div class="st">N ＝ 160 ＋ 10 ＝ <b>170 N</b>。<br>易錯：16/0.1 ＝ 160 N 是平均<b>合力</b>，不是地面的正向力。</div></div>`},
{id:"phys6-055", node:"p6-cushion", lv:3, src:"講義", type:"fill",
 stem:`截面積 2 cm² 的水柱以 10 m/s 垂直打在牆上，打到後順牆流走；水的密度 1000 kg/m³。求牆受到的平均力。`,
 ans:"20 N",
 sol:`<div class="steps"><div class="st"><b>連續流的做法</b>：取 1 s 內打到牆的水為研究對象。A ＝ 2 cm² ＝ 2×10⁻⁴ m²（單位要換）。<svg viewBox='0 0 320 90' width='300' style='max-width:100%;color:inherit'><rect x='20' y='32' width='200' height='26' fill='currentColor' fill-opacity='.15' stroke='currentColor'/><line x1='250' y1='10' x2='250' y2='80' stroke='currentColor' stroke-width='3'/><line x1='30' y1='45' x2='215' y2='45' stroke='currentColor'/><polygon points='225,45 213,41 213,49' fill='currentColor'/><text x='40' y='26' font-size='11' fill='currentColor'>1 s 的水段長 vΔt ＝ 10 m</text></svg></div><div class="st">質量 m ＝ ρAvΔt ＝ 1000×2×10⁻⁴×10×1 ＝ 2 kg。</div><div class="st">水順牆流走，垂直牆方向速度 10 → 0：Δp ＝ 2×(0 − 10) ＝ −20 kg·m/s。牆對水的力 −20 N，牆受水的力 <b>20 N</b>（沿水原流向，第三定律）。<br>易錯：把 2 cm² 當 2 m²，得 200000 N。</div></div>`},
{id:"phys6-056", node:"p6-bounce", lv:2, src:"講義", type:"fill",
 stem:`0.5 kg 的球以 10 m/s 向右撞牆，以 6 m/s 向左彈回，接觸 0.02 s。求球受牆的平均力。忽略接觸期間重力的衝量。`,
 ans:"400 N，向左",
 sol:`<p>取向右為正：v前 ＝ ＋10、v後 ＝ −6。Δp ＝ 0.5×(−6 − 10) ＝ −8 kg·m/s。</p><p>F ＝ Δp/Δt ＝ −8/0.02 ＝ <b>−400 N</b>，大小 400 N、向左。牆受球的力為 400 N 向右（第三定律）。</p><p>易錯：0.5×(10 − 6) ＝ 2——漏掉反彈速度的負號。</p>`},
{id:"phys6-057", node:"p6-cm-two", lv:2, src:"講義", type:"fill",
 stem:`2 kg 在 x ＝ 0，3 kg 在 x ＝ 5 m。求質心位置。`,
 ans:"3 m",
 sol:`<p>x<sub>CM</sub> ＝ (2×0 ＋ 3×5)/(2＋3) ＝ <b>3 m</b>。距 3 kg 為 2 m、距 2 kg 為 3 m，與質量成反比 ✔。</p>`},
{id:"phys6-058", node:"p6-cm-two", lv:3, src:"講義", type:"fill",
 stem:`1 kg、2 kg、3 kg、4 kg 的質點依序位於 (0,0)、(2,0)、(2,2)、(0,2)，單位 m。求質心座標。
<svg viewBox='0 0 260 220' width='230' style='max-width:100%;color:inherit'><line x1='40' y1='180' x2='230' y2='180' stroke='currentColor'/><line x1='40' y1='180' x2='40' y2='15' stroke='currentColor'/><rect x='40' y='40' width='140' height='140' fill='none' stroke='currentColor' stroke-dasharray='4'/><circle cx='40' cy='180' r='6' fill='currentColor'/><circle cx='180' cy='180' r='8' fill='currentColor'/><circle cx='180' cy='40' r='10' fill='currentColor'/><circle cx='40' cy='40' r='12' fill='currentColor'/><text x='46' y='200' font-size='11' fill='currentColor'>1 kg</text><text x='140' y='200' font-size='11' fill='currentColor'>2 kg</text><text x='188' y='36' font-size='11' fill='currentColor'>3 kg</text><text x='54' y='30' font-size='11' fill='currentColor'>4 kg</text></svg>`,
 ans:"(1, 1.4) m",
 sol:`<div class="steps"><div class="st">質量不等，不能說在正方形中心。M ＝ 10 kg。x、y 分開加權。</div><div class="st">x<sub>CM</sub> ＝ (2×2 ＋ 3×2)/10 ＝ <b>1 m</b>。</div><div class="st">y<sub>CM</sub> ＝ (3×2 ＋ 4×2)/10 ＝ <b>1.4 m</b>，偏向較重的上方（上方 7 kg、下方 3 kg）。</div></div>`},
{id:"phys6-059", node:"p6-cm-internal", lv:3, src:"講義", type:"fill",
 stem:`光滑冰面上，甲 60 kg、乙 40 kg，起初靜止、相距 10 m。兩人拉同一條繩互相靠近直到相遇。相遇點距甲多遠？甲、乙各走多遠？`,
 ans:"相遇點距甲 4 m；甲走 4 m，乙走 6 m",
 sol:`<div class="steps"><div class="st">拉繩力是內力，冰面光滑 ⇒ 水平外力為零 ⇒ 質心保持原位（原本靜止）。</div><div class="st">原質心：以甲為原點，x<sub>CM</sub> ＝ (60×0 ＋ 40×10)/100 ＝ 4 m。<svg viewBox='0 0 320 80' width='300' style='max-width:100%;color:inherit'><line x1='20' y1='40' x2='300' y2='40' stroke='currentColor'/><circle cx='20' cy='40' r='9' fill='currentColor'/><circle cx='300' cy='40' r='7' fill='currentColor'/><circle cx='132' cy='40' r='5' fill='none' stroke='currentColor' stroke-width='2'/><text x='10' y='22' font-size='11' fill='currentColor'>甲60</text><text x='282' y='22' font-size='11' fill='currentColor'>乙40</text><text x='108' y='22' font-size='11' fill='currentColor'>質心(相遇點)</text><text x='60' y='64' font-size='11' fill='currentColor'>4 m</text><text x='200' y='64' font-size='11' fill='currentColor'>6 m</text></svg></div><div class="st">相遇時兩人在同一點，這點就是不動的質心：甲走 4 m、乙走 10 − 4 ＝ 6 m。（輕者走得遠，位移與質量成反比。）<br>易錯：取中點 5 m。</div></div>`},
{id:"phys6-060", node:"p6-cm-shell", lv:3, src:"講義", type:"fill",
 stem:`忽略空氣阻力。砲彈若不爆炸，原本落在距發射點 40 m 處。飛行中炸成等質量兩塊，兩塊同時落地；一塊落在 30 m，另一塊落在哪裡？`,
 ans:"50 m",
 sol:`<div class="steps"><div class="st">爆炸力是內力，爆炸前後外力只有重力 ⇒ 質心仍沿原拋物線，質心落點仍是 40 m。</div><div class="st">兩塊等質量、同時落地：質心落點 ＝ 兩落點的平均：(30 ＋ x)/2 ＝ 40 ⇒ <b>x ＝ 50 m</b>。<svg viewBox='0 0 320 70' width='300' style='max-width:100%;color:inherit'><line x1='10' y1='40' x2='310' y2='40' stroke='currentColor'/><circle cx='10' cy='40' r='4' fill='currentColor'/><circle cx='190' cy='40' r='5' fill='currentColor'/><circle cx='250' cy='40' r='5' fill='none' stroke='currentColor' stroke-width='2'/><circle cx='310' cy='40' r='5' fill='currentColor'/><text x='2' y='28' font-size='11' fill='currentColor'>發射0</text><text x='168' y='28' font-size='11' fill='currentColor'>30</text><text x='228' y='28' font-size='11' fill='currentColor'>質心40</text><text x='290' y='28' font-size='11' fill='currentColor'>50</text></svg></div><div class="st">易錯：以為另一塊落在 40 ＋ 10 以外的位置，或認為兩塊都落在 40 m。只有質心在原落點。</div></div>`},
{id:"phys6-061", node:"p6-cm-boat", lv:2, src:"講義", type:"fill",
 stem:`船質量 80 kg、長 6 m，人質量 40 kg。起初船、人都相對地面靜止，人從船尾走到船頭，水的水平阻力不計。人對地走多遠？船移動多遠？`,
 ans:"人對地 4 m，船反向後退 2 m",
 sol:`<p>水平無外力 ⇒ 質心不動。設人對地前進 x、船後退 y：40x ＝ 80y。人相對船走 6 m：x ＋ y ＝ 6。</p><p>解得 y ＝ <b>2 m</b>、x ＝ <b>4 m</b>。</p><p>易錯：把 6 m（相對船）當成人對地的位移。</p>`},
{id:"phys6-062", node:"p6-cons-cond", lv:2, src:"113分科 物理 第1題", type:"single",
 stem:`常見的守恆律有：甲.質量守恆、乙.力學能守恆、丙.動量守恆、丁.電荷守恆、戊.質能守恆。在原子核反應的過程中，遵守上列哪些守恆定律？`,
 opts:["僅有甲丙","僅有甲丙丁","僅有乙丙丁","僅有丙丁戊","僅有乙丁戊"], ans:"D",
 sol:`<p>核反應前後，質量會轉為能量（Δm c²），力學能也可與其他形式的能互相轉換，故「質量」與「力學能」不會單獨守恆，只有「質能」總和守恆（戊）。</p><p>動量（丙）、電荷（丁）在核反應中仍守恆；原子核反應也遵守角動量守恆。故選 丙丁戊。</p><p>本題的重點：動量守恆的條件是「無外力」，在孤立的反應中是普遍成立的守恆律，不受「作用力是強是弱」影響。</p>`},
{id:"phys6-063", node:"p6-cons-dir", lv:3, src:"講義", type:"fill",
 stem:`靜止於光滑水平桌面的 3 kg 物體炸成三塊，各 1 kg。其中一塊以 3 m/s 向東，另一塊以 4 m/s 向北。求第三塊的速率與方向。`,
 ans:"5 m/s，朝西南（南偏西 37°；與西方夾角 53°）",
 sol:`<div class="steps"><div class="st">桌面光滑，水平兩個方向外力都為零，初動量為零 ⇒ 東西、南北各自守恆。</div><div class="st">東西：0 ＝ 1×3 ＋ p<sub>3x</sub> ⇒ p<sub>3x</sub> ＝ −3（向西）。<br>南北：0 ＝ 1×4 ＋ p<sub>3y</sub> ⇒ p<sub>3y</sub> ＝ −4（向南）。</div><div class="st">三塊動量首尾相接成封閉三角形（3-4-5 直角）：|p₃| ＝ √(3²＋4²) ＝ 5 ⇒ v₃ ＝ <b>5 m/s</b>。<svg viewBox='0 0 260 190' width='230' style='max-width:100%;color:inherit'><line x1='40' y1='160' x2='180' y2='160' stroke='currentColor' stroke-width='2'/><polygon points='190,160 178,156 178,164' fill='currentColor'/><line x1='190' y1='160' x2='190' y2='40' stroke='currentColor' stroke-width='2'/><polygon points='190,30 186,42 194,42' fill='currentColor'/><line x1='190' y1='30' x2='46' y2='152' stroke='currentColor' stroke-width='2'/><polygon points='40,160 52,155 46,148' fill='currentColor'/><text x='100' y='178' font-size='11' fill='currentColor'>東 3</text><text x='198' y='100' font-size='11' fill='currentColor'>北 4</text><text x='60' y='80' font-size='11' fill='currentColor'>第三塊 5</text></svg></div><div class="st">方向：向西 3、向南 4，tanθ ＝ 4/3（與西方夾 53°），即朝西南、南偏西 37°。<br>易錯：3＋4 ＝ 7 m/s——垂直方向不能直接相加。</div></div>`},
{id:"phys6-064", node:"p6-cons-collision", lv:3, src:"113分科 物理 第16題（圖6依解析所述數據重繪）", type:"multi",
 stem:`（多選）新車碰撞測試：質量 2000 kg 的汽車以 20 m/s 在水平地面上直線前進，與質量 1000 kg 的靜止箱形障礙物發生一維非彈性正向碰撞，碰後障礙物被向前彈開，汽車車頭內凹但仍向前行駛。空氣阻力與地面摩擦力可忽略。速度感測器測得：碰撞開始（t ＝ 0）後，汽車速率在 0.5 s 內由 20 m/s 降為 10 m/s，之後維持 10 m/s。下列哪些正確？
<svg viewBox='0 0 280 160' width='250' style='max-width:100%;color:inherit'><line x1='40' y1='130' x2='260' y2='130' stroke='currentColor'/><line x1='40' y1='130' x2='40' y2='15' stroke='currentColor'/><path d='M40 30 L100 80 L250 80' fill='none' stroke='currentColor' stroke-width='2'/><line x1='100' y1='80' x2='100' y2='130' stroke='currentColor' stroke-dasharray='3'/><text x='4' y='34' font-size='11' fill='currentColor'>20</text><text x='4' y='84' font-size='11' fill='currentColor'>10</text><text x='92' y='146' font-size='11' fill='currentColor'>0.5</text><text x='232' y='146' font-size='11' fill='currentColor'>t(s)</text><text x='6' y='12' font-size='11' fill='currentColor'>汽車速率(m/s)</text></svg>`,
 opts:["在 0.5 s 後，汽車與障礙物分離","在 0.5 s 後，汽車動能減少一半","在 0.5 s 後，障礙物速率為 20 m/s","在 0.5 s 內，汽車平均加速度量值為 10 m/s²","在 0.5 s 後，汽車與障礙物的總動能減少 1×10⁵ J"],
 ans:"ACE",
 sol:`<div class="steps"><div class="st"><b>A、C（動量守恆）</b>：0.5 s 後車速不再變 ⇒ 不再受力，已分離。總動量守恆：2000×20 ＝ 2000×10 ＋ 1000×v ⇒ v ＝ <b>20 m/s</b>（C ✔）。障礙物 20 m/s 比車 10 m/s 快，確實分開（A ✔）。</div><div class="st"><b>B ✘</b>：動能與速率平方成正比，速率減半 ⇒ 動能剩 1/4，<b>減少 3/4</b>，不是一半。</div><div class="st"><b>D ✘</b>：a ＝ (20 − 10)/0.5 ＝ 20 m/s²，不是 10。</div><div class="st"><b>E ✔</b>：碰前 ½×2000×20² ＝ 4×10⁵ J；碰後 ½×2000×10² ＋ ½×1000×20² ＝ 1×10⁵ ＋ 2×10⁵ ＝ 3×10⁵ J；總動能減少 <b>1×10⁵ J</b>（轉成車頭形變、熱、聲）。這是非彈性碰撞：動量守恆、動能不守恆。</div></div>`, tags:["易錯"]},
{id:"phys6-065", node:"p6-cons-recoil", lv:3, src:"講義", type:"fill",
 stem:`光滑水平地面上，一輛不含砲彈的 100 kg 砲車起初靜止。10 kg 砲彈以相對地面 50 m/s、仰角 37°（cos37° ＝ 0.8）射出。求砲車的後退速率，並判斷鉛直方向動量是否守恆。`,
 ans:"4 m/s；鉛直方向不守恆",
 sol:`<div class="steps"><div class="st">光滑地面只保證<b>水平</b>無外力，所以只守恆水平動量。砲彈水平分速 50cos37° ＝ 40 m/s。<svg viewBox='0 0 250 170' width='220' style='max-width:100%;color:inherit'><line x1='30' y1='140' x2='190' y2='140' stroke='currentColor' stroke-width='2'/><polygon points='200,140 188,136 188,144' fill='currentColor'/><line x1='200' y1='140' x2='200' y2='40' stroke='currentColor' stroke-width='2'/><polygon points='200,30 196,42 204,42' fill='currentColor'/><line x1='30' y1='140' x2='196' y2='34' stroke='currentColor' stroke-width='2'/><text x='90' y='158' font-size='11' fill='currentColor'>水平 40</text><text x='206' y='90' font-size='11' fill='currentColor'>鉛直 30</text><text x='60' y='80' font-size='11' fill='currentColor'>50 m/s</text><text x='60' y='132' font-size='11' fill='currentColor'>37°</text></svg></div><div class="st">水平：0 ＝ 10×40 − 100V ⇒ <b>V ＝ 4 m/s</b>（向後）。</div><div class="st">鉛直：發射時地面正向力突然增大，給系統向下的外力衝量 ⇒ 鉛直動量<b>不守恆</b>。<br>易錯：用 10×50 ＝ 100V 得 5 m/s。</div></div>`},
{id:"phys6-066", node:"p6-cons-dv", lv:2, src:"講義", type:"fill",
 stem:`靜止的 4 kg 物體在光滑水平面上裂成 1 kg 與 3 kg 兩塊；1 kg 那塊以 6 m/s 向右。另一塊的速度為何？`,
 ans:"2 m/s，向左",
 sol:`<p>取向右為正，系統初動量 0：0 ＝ 1×6 ＋ 3v ⇒ v ＝ <b>−2 m/s</b>（向左 2 m/s）。</p><p>質量大的速度小（Δp 等大，Δv ＝ Δp/m）。易錯：以為另一塊也是 6 m/s。</p>`},
{id:"phys6-067", node:"p6-L-def", lv:3, src:"講義", type:"fill",
 stem:`1 kg 質點以 4 m/s 運動，由 O 指向質點的連線 r 長 5 m，r 與速度方向夾 θ ＝ 30°。求力臂 d 與對 O 的角動量大小。`,
 ans:"d ＝ 2.5 m；L ＝ 10 kg·m²/s",
 sol:`<div class="steps"><div class="st">速度不垂直 r，不能直接用 mvr。L ＝ p·d，d 是 O 到動量作用線的垂直距離。<svg viewBox='0 0 300 190' width='260' style='max-width:100%;color:inherit'><line x1='20' y1='60' x2='290' y2='60' stroke='currentColor'/><circle cx='60' cy='160' r='4' fill='currentColor'/><circle cx='233' cy='60' r='6' fill='currentColor'/><line x1='60' y1='160' x2='233' y2='60' stroke='currentColor' stroke-width='2'/><line x1='60' y1='160' x2='60' y2='60' stroke='currentColor' stroke-dasharray='4'/><text x='44' y='178' font-size='11' fill='currentColor'>O</text><text x='14' y='115' font-size='11' fill='currentColor'>d</text><text x='120' y='120' font-size='11' fill='currentColor'>r＝5</text><text x='250' y='50' font-size='11' fill='currentColor'>v＝4，θ＝30°</text></svg></div><div class="st">d ＝ r sinθ ＝ 5×0.5 ＝ <b>2.5 m</b>。</div><div class="st">L ＝ p·d ＝ (1×4)×2.5 ＝ <b>10 kg·m²/s</b>。<br>易錯：1×4×5 ＝ 20（把 sin30° 當 1）。</div></div>`},
{id:"phys6-068", node:"p6-L-circ", lv:2, src:"講義", type:"fill",
 stem:`0.2 kg 小球作等速圓周運動，半徑 0.5 m、速率 4 m/s。求對圓心的角動量大小與角速度，並用兩種式子核對。`,
 ans:"L ＝ 0.4 kg·m²/s；ω ＝ 8 rad/s",
 sol:`<p>L ＝ mvr ＝ 0.2×4×0.5 ＝ <b>0.4</b>；ω ＝ v/r ＝ 4/0.5 ＝ <b>8 rad/s</b>。</p><p>核對：L ＝ mr²ω ＝ 0.2×0.25×8 ＝ 0.4 ✔。易錯：0.2×0.5×8 ＝ 0.8（r² 漏一個 r）。</p>`},
{id:"phys6-069", node:"p6-L-circ", lv:2, src:"講義", type:"fill",
 stem:`0.5 kg 質點繞 O 作半徑 2 m 的圓周運動，週期 2 s。求角速度及對 O 的角動量大小。`,
 ans:"ω ＝ π rad/s；L ＝ 2π ≈ 6.28 kg·m²/s",
 sol:`<p>ω ＝ 2π/T ＝ π rad/s（一圈轉 2π 弧度）。</p><p>L ＝ mr²ω ＝ 0.5×4×π ＝ <b>2π ≈ 6.28</b>。</p><p>易錯：把週期 2 s 當成 2 rad/s，或 ω ＝ 1/2。</p>`},
{id:"phys6-070", node:"p6-L-ref", lv:3, src:"講義", type:"fill",
 stem:`2 kg 質點以 3 m/s 沿直線等速前進，O 點到運動直線的垂直距離 d ＝ 4 m。當質點距 O 為 r ＝ 5 m（sinθ ＝ 4/5）時，用兩種方法求角動量；後來質點到 r ＝ 8 m 時，角動量為何？`,
 ans:"24 kg·m²/s；r ＝ 8 m 時仍為 24",
 sol:`<div class="steps"><div class="st">p ＝ 2×3 ＝ 6 kg·m/s。<svg viewBox='0 0 300 190' width='260' style='max-width:100%;color:inherit'><line x1='20' y1='50' x2='290' y2='50' stroke='currentColor'/><circle cx='70' cy='160' r='4' fill='currentColor'/><circle cx='160' cy='50' r='6' fill='currentColor'/><circle cx='250' cy='50' r='6' fill='none' stroke='currentColor' stroke-width='2'/><line x1='70' y1='160' x2='160' y2='50' stroke='currentColor'/><line x1='70' y1='160' x2='250' y2='50' stroke='currentColor' stroke-dasharray='3'/><line x1='70' y1='160' x2='70' y2='50' stroke='currentColor' stroke-width='2'/><text x='54' y='178' font-size='11' fill='currentColor'>O</text><text x='36' y='110' font-size='11' fill='currentColor'>d＝4</text><text x='110' y='120' font-size='11' fill='currentColor'>r＝5</text><text x='235' y='34' font-size='11' fill='currentColor'>r＝8</text></svg></div><div class="st">角度法：L ＝ rp sinθ ＝ 5×6×0.8 ＝ 24。<br>力臂法：L ＝ p·d ＝ 6×4 ＝ 24。</div><div class="st">r 變成 8 m 時，質點仍在同一條直線上以同樣動量前進，d 與 p 都沒變 ⇒ L 仍是 <b>24</b>。等速直線運動對任一固定點 L 不變。<br>易錯：8×6 ＝ 48（以為 sinθ ＝ 1）。</div></div>`},
{id:"phys6-071", node:"p6-Lc-central", lv:3, src:"112分科 物理 第16題", type:"multi",
 stem:`（多選）有一環繞地球、原本作圓周運動的人造衛星，因故失去可維持軌道的動力，現受空氣阻力影響，離地高度逐漸變小。假設衛星質量不變，在其失去動力後，下列敘述哪些正確？`,
 opts:["動量量值始終不變","角動量量值逐漸變小","總力學能逐漸變小","重力位能逐漸變大","重力位能逐漸變小"],
 ans:"BCE",
 sol:`<div class="steps"><div class="st"><b>先判斷有沒有力矩</b>：地球引力是連心力（力矩 0），但<b>空氣阻力</b>沿運動方向反向，力臂 ≠ 0，對地心有力矩 ⇒ 衛星對地心的角動量<b>不守恆</b>，逐漸變小（B ✔）。</div><div class="st"><b>力學能</b>：阻力做負功，E ＝ −GMm/(2r) 逐漸減小（C ✔）。</div><div class="st"><b>位能</b>：U ＝ −GMm/r，r 變小 ⇒ U 更負，即<b>變小</b>（E ✔、D ✘）。</div><div class="st"><b>動量</b>：圓周軌道 v ＝ √(GM/r)，r 變小 ⇒ v 變大，動量 mv 變大（A ✘）。<br>注意：阻力雖消耗力學能，卻使衛星速率「變快」（位能減少量大於總能量減少量）。</div></div>`, tags:["易錯"]},
{id:"phys6-072", node:"p6-Lc-hole", lv:3, src:"講義", type:"fill",
 stem:`光滑水平桌面上有 0.5 kg 小球，繩穿過桌面小孔 O。起初球以 r ＝ 0.4 m、v ＝ 2 m/s 作圓周運動；向下拉繩，最後球在 r ＝ 0.2 m 再作圓周運動。求最後速率、前後角速度，以及前後圓周運動時繩的張力。`,
 ans:"v′ ＝ 4 m/s；ω：5 → 20 rad/s；T：5 N → 40 N",
 sol:`<div class="steps"><div class="st">張力指向 O，是連心力，對 O 力矩為零 ⇒ 角動量守恆（速率不會不變）。<svg viewBox='0 0 330 150' width='290' style='max-width:100%;color:inherit'><circle cx='80' cy='75' r='56' fill='none' stroke='currentColor' stroke-dasharray='4'/><circle cx='80' cy='75' r='28' fill='none' stroke='currentColor'/><circle cx='80' cy='75' r='3' fill='currentColor'/><circle cx='136' cy='75' r='5' fill='currentColor'/><circle cx='108' cy='75' r='4' fill='none' stroke='currentColor' stroke-width='2'/><text x='146' y='72' font-size='11' fill='currentColor'>前 r＝0.4，v＝2</text><text x='146' y='92' font-size='11' fill='currentColor'>後 r＝0.2，v＝4</text></svg></div><div class="st">0.5×0.4×2 ＝ 0.5×0.2×v′ ⇒ <b>v′ ＝ 4 m/s</b>。</div><div class="st">ω：2/0.4 ＝ <b>5</b> rad/s → 4/0.2 ＝ <b>20</b> rad/s（4 倍）。</div><div class="st">T ＝ mv²/r：前 0.5×4/0.4 ＝ <b>5 N</b>；後 0.5×16/0.2 ＝ <b>40 N</b>（8 倍）。<br>易錯：以為 v′ ＝ 2 m/s 而算出 10 N。</div></div>`},
{id:"phys6-073", node:"p6-Lc-hole", lv:2, src:"講義", type:"fill",
 stem:`單一質點繞固定點 O 作圓周運動，對 O 的角動量守恆。半徑由 0.8 m 縮至 0.4 m，原角速度 2 rad/s；縮短後再作圓周運動。求新的角速度。`,
 ans:"8 rad/s",
 sol:`<p>L ＝ mr²ω 守恆：m×0.8²×2 ＝ m×0.4²×ω′ ⇒ ω′ ＝ 2×(0.8/0.4)² ＝ <b>8 rad/s</b>。</p><p>易錯：只乘一次半徑比得 4 rad/s；ω 與 r² 成反比。</p>`},
{id:"phys6-074", node:"p6-Lc-planet", lv:3, src:"改編自 112分科 物理 第14題（略去表1，B 選項改寫）", type:"multi",
 stem:`（多選）假設太陽系各行星皆繞太陽作等速率圓周運動，且各行星的軌道半徑 r 與公轉週期 T 滿足 T²∝r³（克卜勒第三定律）。下列有關「離太陽愈遠的行星」的推論，哪些正確？`,
 opts:["公轉角速率愈小","自轉角速率必愈小","繞日運行的速率愈小","繞日的角動量量值必愈小","所受太陽的重力量值必愈小"],
 ans:"AC",
 sol:`<p>T² ∝ r³ ⇒ ω ＝ 2π/T ∝ r<sup>−3/2</sup>，r 愈大 ω 愈小（A ✔）；v ＝ rω ∝ r<sup>−1/2</sup>，r 愈大 v 愈小（C ✔）。</p><p>B ✘：自轉與公轉無關，原題依表中的數據看不出規律。</p><p>D ✘：L ＝ mvr ＝ m√(GMr) ∝ m√r，還與<b>行星質量 m</b> 有關，r 大時 L 反而常較大；單一行星的 L 守恆，不同行星之間不能比出「愈遠愈小」。</p><p>E ✘：F ＝ GMm/r²，也與行星質量 m 有關，質量大的遠行星（如木星）受力可大於近處小行星。</p>`},
{id:"phys6-075", node:"p6-Lc-area", lv:2, src:"講義", type:"fill",
 stem:`2 kg 質點以 3 m/s 運動，某刻距 O 為 5 m，r 與速度的夾角 θ 滿足 sinθ ＝ 0.8。求對 O 的面積速率，並用角動量驗算。`,
 ans:"6 m²/s",
 sol:`<p>ΔA/Δt ＝ ½ r v sinθ ＝ ½×5×3×0.8 ＝ <b>6 m²/s</b>。</p><p>驗算：L ＝ m r v sinθ ＝ 2×5×3×0.8 ＝ 24，L/(2m) ＝ 24/4 ＝ 6 ✔。</p><p>易錯：L/2 ＝ 12（漏掉質量），或漏掉三角形面積的 ½。</p>`},
{id:"phys6-076", node:"p6-momentum", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A059_30_46.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>動量是向量；衝量＝動量變化量 Δp＝p後−p前，要用向量相減。</p><p><b>列式與結果：</b></p><p>衝量 ＝ Δp ＝ (0, mv) − (mv, 0) ＝ (−mv, mv) ⇒ 量值 <strong>√2mv</strong>，指向左上，與 +x 夾 <strong>135°</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>直接把兩個動量大小相減（mv−mv＝0）。速度方向改變 90° 時 Δp 不為零，而是 √2 mv。</p>`},
{id:"phys6-077", node:"p6-impulse", lv:3, src:"105指考", type:"single",
 stem:`<img src="img/phys6/A062_43p8_55.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>撞擊力的平均值 F＝mΔv/Δt，兩球迎面（反向）時 Δv 要用速度相加。</p><p><b>列式與結果：</b></p><p>Δv ＝ 80 ＋ 100 ＝ 180 km/h ＝ 50 m/s（反向要相加）<br />
F ＝ mΔv/Δt ＝ 0.05 × 50/0.10 ＝ <strong>25 N</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>把末速當成負值卻忘了和初速相加，或單位沒把 km/h 換成 m/s（÷3.6）。</p>`},
{id:"phys6-078", node:"p6-ftgraph", lv:3, src:"103指考", type:"single",
 stem:`<img src="img/phys6/A055_49_67.jpg" alt="講義題圖">`,
 ans:"B",
 sol:`<p><b>觀念：</b>a–t 圖面積＝Δv；衝量＝mΔv。圖中在 t 軸下方的面積為負。</p><p><b>列式與結果：</b></p><p>a–t 圖面積 ＝ Δv：</p>
<ul>
<li>0～1 s：2 × 1 ＝ 2</li>
<li>1～4 s：由 2 直線降到 −2，上下兩塊三角形面積相等，合計 0</li>
</ul>
<p>Δv ＝ 2 m/s ⇒ 衝量 ＝ mΔv ＝ 2 × 2 ＝ <strong>4 N·s</strong></p><p><b>答案：</b>B（選項見題圖）</p><p><b>易錯：</b>把 a–t 圖面積當成衝量直接用，漏乘質量 m；或忘了下方面積要扣掉。</p>`},
{id:"phys6-079", node:"p6-ftgraph", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A055_80_92.jpg" alt="講義題圖">`,
 ans:"1 : 11",
 sol:`<p><b>觀念：</b>先由圖寫出 a 對 t 的關係，a–t 面積（含負值）∝ 衝量。</p><p><b>列式與結果：</b></p><p>由圖 a ＝ −1 ＋ t/2（t ＝ 0 時 −1，t ＝ 2 時 0）。衝量 ∝ a–t 面積：</p>
<ul>
<li>0～5 s：−1 × 5 ＋ (25/4) ＝ 1.25</li>
<li>5～10 s：−1 × 5 ＋ (100 − 25)/4 ＝ 13.75</li>
</ul>
<p>比 ＝ 1.25 : 13.75 ＝ <strong>1 : 11</strong></p><p><b>答案：</b>1 : 11</p><p><b>易錯：</b>正負面積要分段各自算，不能整段直接用梯形公式。</p>`},
{id:"phys6-080", node:"p6-cushion", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A068_12_29.jpg" alt="講義題圖"><img src="img/phys6/A068_29_48.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>撞擊時乘客動量變化 Δp 相同，F–t 圖面積相同。沒繫安全帶者碰撞較晚、時間更短，力峰值更大。</p><p><b>列式與結果：</b></p><p>不論是否繫安全帶，乘客的動量變化相同 ⇒ F–t 圖<strong>面積相同</strong>。<br />
沒繫安全帶時，乘客先繼續往前衝，<strong>較晚</strong>才撞上前方的方向盤或車窗，而且撞擊時間短 ⇒ 力晚出現、時間短、峰值大 ⇒ (C)。</p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>以為沒繫安全帶面積較小；面積（衝量）其實相同，差在高度與寬度。</p>`},
{id:"phys6-081", node:"p6-cushion", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A068_12_29.jpg" alt="講義題圖"><img src="img/phys6/A068_66_82.jpg" alt="講義題圖">`,
 ans:"A",
 sol:`<p><b>觀念：</b>先用 v²＝2as 求減速度，再用 F＝ma 求平均力。</p><p><b>列式與結果：</b></p><p>v ＝ 72 km/h ＝ 20 m/s，0.20 m 內停下：a ＝ v²/(2s) ＝ 400/0.4 ＝ 1000 m/s²<br />
F<sub>1</sub> ＝ 30 × 1000 ＝ <strong>3.0×10<sup>4</sup> N</strong></p><p><b>答案：</b>A（選項見題圖）</p><p><b>易錯：</b>72 km/h 要先換成 20 m/s；停止距離別當成時間。</p>`},
{id:"phys6-082", node:"p6-cushion", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A068_12_29.jpg" alt="講義題圖"><img src="img/phys6/A068_82_93.jpg" alt="講義題圖">`,
 ans:"B",
 sol:`<p><b>觀念：</b>同樣動能，停止距離愈長，平均力愈小：F∝1/s。</p><p><b>列式與結果：</b></p><p>停止距離 0.50 m：a ＝ 400/1.0 ＝ 400 ⇒ F<sub>2</sub> ＝ 12000 N<br />
F<sub>2</sub>/F<sub>1</sub> ＝ 0.20/0.50 ＝ <strong>0.4</strong>（同樣動能，距離愈長力愈小）</p><p><b>答案：</b>B（選項見題圖）</p><p><b>易錯：</b>直接用 Δp/Δt 卻沒給 Δt；用距離比較較直接。</p>`},
{id:"phys6-083", node:"p6-cm-two", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A060_67_82.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>兩物體加速度不同時，質心加速度 a_cm＝Σm a/Σm，要帶方向正負。</p><p><b>列式與結果：</b></p><p>a ＝ (4 − 2) × 10/6 ＝ 10/3 m/s²，m<sub>1</sub> 向下、m<sub>2</sub> 向上<br />
a<sub>CM</sub> ＝ [4(−10/3) ＋ 2(10/3)]/6 ＝ −10/9（向下）<br />
2 s 後 v<sub>CM</sub> ＝ <strong>20/9 m/s</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>直接用 (m1−m2)g/(m1+m2) 當質心加速度，忘了質心加速度是各物加速度的質量加權平均。</p>`},
{id:"phys6-084", node:"p6-cm-internal", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A056_80_89.jpg" alt="講義題圖">`,
 ans:"5d/3",
 sol:`<p><b>觀念：</b>磁鐵間作用力是內力，質心位置不變，據此算碰撞點。</p><p><b>列式與結果：</b></p><p>兩磁鐵之間是內力，質心不動：x<sub>CM</sub> ＝ [m(d/2) ＋ 2m(3d)]/3m ＝ 13d/6<br />
碰在一起時，碰撞點為 c：m 在 [c − d, c]、2m 在 [c, c ＋ 2d]<br />
質心 ＝ [m(c − d/2) ＋ 2m(c ＋ d)]/3m ＝ c ＋ d/2 ＝ 13d/6 ⇒ <strong>c ＝ 5d/3</strong></p><p><b>答案：</b>5d/3</p><p><b>易錯：</b>以為兩物各自走一半距離；質量不同，位移與質量成反比。</p>`},
{id:"phys6-085", node:"p6-cm-shell", lv:3, src:"107指考", type:"single",
 stem:`<img src="img/phys6/A062_10_25p8.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>炸裂是內力，質心仍依原拋體／自由落體軌跡；碎片落地前質心位置可直接用運動學求。</p><p><b>列式與結果：</b></p><p>質心照常自由落下：2 s 後高度 30 − 20 ＝ 10 m<br />
m<sub>1</sub> × 0 ＋ (8 − m<sub>1</sub>) × 16 ＝ 8 × 10 ⇒ <strong>m<sub>1</sub> ＝ 3.0 kg</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>碎片落地後地面給外力，質心才會偏離，不可再用原軌跡。</p>`},
{id:"phys6-086", node:"p6-cm-shell", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A056_8p5_22.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>爆炸為內力，質心仍自由落下；用 Σm y＝M y_cm 求另一片高度。</p><p><b>列式與結果：</b></p><p>爆炸是內力，質心照樣自由落下：10 s 後落下 ½ × 10 × 100 ＝ 500 m ⇒ 質心高度 100 m<br />
大片（質量 2）在地面：2 × 0 ＋ 1 × h ＝ 3 × 100 ⇒ <strong>h ＝ 300 m</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>只看爆炸後的碎片，忘了質心高度是質量加權平均。</p>`},
{id:"phys6-087", node:"p6-cm-shell", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A056_62p5_71p5.jpg" alt="講義題圖">`,
 ans:"150 m",
 sol:`<p><b>觀念：</b>物體炸成兩片：質心仍作原鉛直上拋；一片落地時高度為 0，另一片位置由質心反推。</p><p><b>列式與結果：</b></p><p>質心照常作鉛直上拋：y ＝ 40 × 5 − ½ × 10 × 25 ＝ 75 m<br />
兩片等質量，一片在地面（0）⇒ 另一片 ＝ 2 × 75 ＝ <strong>150 m</strong></p><p><b>答案：</b>150 m</p><p><b>易錯：</b>兩片質量相同時，質心在兩片連線中點，不是另一片也落在地面。</p>`},
{id:"phys6-088", node:"p6-cm-shell", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A060_24_37.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>兩片同時落地，質心照原拋物線落到射程 R。</p><p><b>列式與結果：</b></p><p>兩片同時落地 ⇒ 質心照原拋物線落到射程 R ＝ v²/g ＝ 6400/10 ＝ 640 m<br />
(2 × 450 ＋ 1 × x)/3 ＝ 640 ⇒ <strong>x ＝ 1020 m</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>忘了質量不相等，不能直接把兩片落點取平均。</p>`},
{id:"phys6-089", node:"p6-cm-boat", lv:3, src:"106指考", type:"single",
 stem:`<img src="img/phys6/A062_25p8_43p8.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>水平無外力，人＋板的質心水平位置不動；人走動時板反向移動。</p><p><b>列式與結果：</b></p><ul>
<li>(A) ✗ 人腳向後推板，板向後移動，人對板<strong>作正功</strong></li>
<li>(B) ✗ 地面對板只有正向力，垂直位移，不作功</li>
<li>(C) ○ 水平無外力，人＋板的質心不動</li>
<li>(D) ✗</li>
<li>(E) ✗ 總動量一直為 0，人停下板也停下</li>
</ul><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>以為人停下時板仍繼續運動；總動量為 0，人停則板停。</p>`},
{id:"phys6-090", node:"p6-cm-boat", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A056_38_46.jpg" alt="講義題圖">`,
 ans:"4 公尺（與人行走方向相反）",
 sol:`<p><b>觀念：</b>水平無外力，質心不動：人對船位移 L，船退 x，m(L−x)＝Mx。</p><p><b>列式與結果：</b></p><p>質心不動：人相對船走 12 m，船退 x：60(12 − x) ＝ 120x ⇒ <strong>x ＝ 4 m</strong></p><p><b>答案：</b>4 公尺（與人行走方向相反）</p><p><b>易錯：</b>把 12 m 當成人對地的位移；12 m 是相對船的位移。</p>`},
{id:"phys6-091", node:"p6-cm-boat", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A060_82_94.jpg" alt="講義題圖">`,
 ans:"A",
 sol:`<p><b>觀念：</b>船上兩人互換位置，用質心不動列式：Σm Δx＝0，注意位移是對地的。</p><p><b>列式與結果：</b></p><p>設船移動 x（向右為正），甲由左到右 ＋10、乙由右到左 −10（相對船）：<br />
30(10 ＋ x) ＋ 70(−10 ＋ x) ＋ 50x ＝ 0 ⇒ 150x ＝ 400 ⇒ <strong>x ＝ 8/3 m</strong></p><p><b>答案：</b>A（選項見題圖）</p><p><b>易錯：</b>把相對船的位移當成對地位移；每個人對地位移＝相對船位移＋船位移。</p>`},
{id:"phys6-092", node:"p6-cons-dir", lv:3, src:"講義", type:"multi",
 stem:`<p>（多選）</p><img src="img/phys6/A061_38_52.jpg" alt="講義題圖"><img src="img/phys6/A061_69_81p2.jpg" alt="講義題圖">`,
 ans:"BD",
 sol:`<p><b>觀念：</b>盒在光滑水平面，水平無外力，故水平方向動量守恆、質心水平位置不動：乙往右時盒往左。</p><p><b>列式與結果：</b></p><p>水平無外力 ⇒ 水平質心不動，乙往右時盒往左，乙往左時盒往右。</p>
<ul>
<li>(A) ✗</li>
<li>(B) ○ 左高點 → 最低點：乙向右 ⇒ 盒向左</li>
<li>(C) ✗ 最低點 → 右高點：乙仍向右 ⇒ 盒向<strong>左</strong></li>
<li>(D) ○ 右高點 → 最低點：乙向左 ⇒ 盒向右</li>
<li>(E) ✗ 最低點 → 左高點：乙向左 ⇒ 盒向<strong>右</strong></li>
</ul><p><b>答案：</b>BD（選項見題圖）</p><p><b>易錯：</b>把整個擺動過程都當成盒向同一方向移動；盒的方向隨乙的左右而變。</p>`},
{id:"phys6-093", node:"p6-cons-dir", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A061_38_52.jpg" alt="講義題圖"><img src="img/phys6/A061_81p2_87.jpg" alt="講義題圖">`,
 ans:"−1 cm；−2 cm（向左 2 cm）",
 sol:`<p><b>觀念：</b>水平質心不動：以質心位置不變，求盒的位移。</p><p><b>列式與結果：</b></p><p>開始時乙在 x ＝ −5 sin37° ＝ −3 cm，盒的質心在 0：<br />
x<sub>CM</sub> ＝ (2m × 0 ＋ m × (−3))/3m ＝ <strong>−1 cm</strong>，之後一直不變。<br />
乙擺到右高點時相對盒在 ＋3，盒位移 X：2mX ＋ m(X ＋ 3) ＝ −3m ⇒ <strong>X ＝ −2 cm</strong></p><p><b>答案：</b>−1 cm；−2 cm（向左 2 cm）</p><p><b>易錯：</b>把乙的位移直接當成盒的位移；兩者要依質量分配。</p>`},
{id:"phys6-094", node:"p6-cons-dir", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A059_46_57.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>動量是向量，沿 x、y 兩方向分別守恆。</p><p><b>列式與結果：</b></p><p>甲原本沿 x：p；碰後沿 y：p'。乙的動量 ＝ (p, −p') ⇒ 量值 √(p² ＋ p'²)，速度 ＝ <strong>√(p² ＋ p'²)/M</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>只用大小相加，忽略方向。</p>`},
{id:"phys6-095", node:"p6-cons-collision", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A059_57_70.jpg" alt="講義題圖">`,
 ans:"A",
 sol:`<p><b>觀念：</b>三者碰撞（完全非彈性）：沿 x、y 分別求總動量，再除以總質量。</p><p><b>列式與結果：</b></p><p>三者都朝原點運動而碰撞：</p>
<ul>
<li>3m：(3mv, 0)</li>
<li>右上的 m：√2v 朝左下 ⇒ (−mv, −mv)</li>
<li>右下的 m：(−mv, ＋mv)</li>
</ul>
<p>總動量 (mv, 0)，總質量 5m ⇒ <strong>v/5</strong></p><p><b>答案：</b>A（選項見題圖）</p><p><b>易錯：</b>把動量大小直接相加；方向相反的動量要相消。</p>`},
{id:"phys6-096", node:"p6-cons-collision", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A060_54_67.jpg" alt="講義題圖">`,
 ans:"D",
 sol:`<p><b>觀念：</b>碰撞前後總動量（向量）守恆，用分量求出另一球的速度方向。</p><p><b>列式與結果：</b></p><p>黑球 v<sub>0</sub>/(2√2) 東偏南 45° ⇒ (v<sub>0</sub>/4, −v<sub>0</sub>/4)<br />
白球 ＝ (v<sub>0</sub>, 0) − (v<sub>0</sub>/4, −v<sub>0</sub>/4) ＝ (3v<sub>0</sub>/4, v<sub>0</sub>/4) ⇒ <strong>tanθ ＝ 1/3</strong></p><p><b>答案：</b>D（選項見題圖）</p><p><b>易錯：</b>把角度當成與 x 軸夾角卻用錯三角函數；tanθ＝分量比。</p>`},
{id:"phys6-097", node:"p6-cons-collision", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A058_8p5_26.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>炸裂在最高點，內力極大，視為動量守恆：爆炸前水平動量＝爆炸後水平動量之和。</p><p><b>列式與結果：</b></p><p>最高點只有水平速度 v，三塊質量各 m：</p>
<ul>
<li>乙自由落下 ⇒ 水平速度 0</li>
<li>丙循原路徑回到拋射點 ⇒ 水平速度 −v</li>
</ul>
<p>3mv ＝ m v<sub>甲</sub> ＋ 0 ＋ m(−v) ⇒ v<sub>甲</sub> ＝ 4v ⇒ 甲 : 丙 ＝ <strong>4</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>忘了乙「自由落下」代表水平速度為 0，丙「循原路徑回」代表水平速度為 −v。</p>`},
{id:"phys6-098", node:"p6-cons-recoil", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A060_37_54.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>射出飛鏢使木筏後退，兩者相向，相對速率＝v＋木筏後退速率；時間＝距離/相對速率。</p><p><b>列式與結果：</b></p><p>射出時：mv ＝ 2M V ⇒ 木筏（連人）後退 V ＝ mv/(2M)<br />
飛鏢與木筏相向，相對速率 v ＋ mv/2M ＝ v(2M ＋ m)/2M<br />
t ＝ L ÷ 相對速率 ＝ <strong>2ML/[(2M ＋ m)v]</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>用 L/v 當作時間，忘了木筏也在退。</p>`},
{id:"phys6-099", node:"p6-cons-recoil", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A058_38_53.jpg" alt="講義題圖">`,
 ans:"(1) m0v0/(M ＋ 2m)，與 v0 同向　(2) 2m0v0/(M ＋ 2m ＋ m0)，與 v0 同向",
 sol:`<p><b>觀念：</b>整個系統水平方向不受外力，原本靜止，總動量為 0。</p><p><b>列式與結果：</b></p><p>取整個系統（船、兩人、兩球），水平方向不受外力，原本靜止 ⇒ 總動量 0。</p>
<p>(1) 兩球在空中：m<sub>0</sub>v<sub>0</sub> ＋ m<sub>0</sub>(−2v<sub>0</sub>) ＋ (M ＋ 2m)v<sub>1</sub> ＝ 0 ⇒ <strong>v<sub>1</sub> ＝ m<sub>0</sub>v<sub>0</sub>/(M ＋ 2m)</strong></p>
<p>(2) 乙接住甲的球（回到船上），乙擲的球落水帶著 −2m<sub>0</sub>v<sub>0</sub> 離開：<br />
(M ＋ 2m ＋ m<sub>0</sub>)v<sub>2</sub> ＋ (−2m<sub>0</sub>v<sub>0</sub>) ＝ 0 ⇒ <strong>v<sub>2</sub> ＝ 2m<sub>0</sub>v<sub>0</sub>/(M ＋ 2m ＋ m<sub>0</sub>)</strong></p><p><b>答案：</b>(1) m0v0/(M ＋ 2m)，與 v0 同向　(2) 2m0v0/(M ＋ 2m ＋ m0)，與 v0 同向</p><p><b>易錯：</b>把球速度當成對船的速度；要用對地速度列守恆式。</p>`},
{id:"phys6-100", node:"p6-cons-recoil", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A059_70_80.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>水從底部流出時帶著與車相同的水平速度離開，對車沒有水平推力，車速不變。</p><p><b>列式與結果：</b></p><p>倒水：1000 × 30 ＝ 1200V ⇒ V ＝ 25 m/s<br />
水從底部流出時帶著和車相同的水平速度離開，不會推車也不會拉車 ⇒ 車速仍為 <strong>25 m/s</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>以為水流出後車會加速；流出水平速度與車同，不產生推力。</p>`},
{id:"phys6-101", node:"p6-cons-dv", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A058_83_92.jpg" alt="講義題圖">`,
 ans:"1.5",
 sol:`<p><b>觀念：</b>「相對於人」的速度要換成對地速度，才能代入動量守恆。</p><p><b>列式與結果：</b></p><p>球相對人 8 m/s ⇒ 對地 V ＋ 8<br />
(55 ＋ 5 ＋ 20) × 2 ＝ 75V ＋ 5(V ＋ 8) ⇒ 160 ＝ 80V ＋ 40 ⇒ <strong>V ＝ 1.5 m/s</strong><br />
（注意「相對於人」的速度要換成對地速度才能代入動量守恆。）</p><p><b>答案：</b>1.5</p><p><b>易錯：</b>直接把 8 m/s 當作對地速度代入。</p>`},
{id:"phys6-102", node:"p6-cons-dv", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A059_80_97.jpg" alt="講義題圖">`,
 ans:"B",
 sol:`<p><b>觀念：</b>兩人反方向運動，相對速度大小＝兩人速率相加；Δp 等大則質量小者 Δv 大。</p><p><b>列式與結果：</b></p><p>A 擲球後：m<sub>A</sub>v<sub>A</sub> ＝ mv ⇒ v<sub>A</sub> ＝ mv/m<sub>A</sub>（向後）<br />
B 接球後：(m<sub>B</sub> ＋ m)v<sub>B</sub> ＝ mv<br />
兩人反方向 ⇒ 相對速度 ＝ <strong>mv[1/m<sub>A</sub> ＋ 1/(m<sub>B</sub> ＋ m)]</strong></p><p><b>答案：</b>B（選項見題圖）</p><p><b>易錯：</b>把相對速度當成速度差；反向時要相加。</p>`},
{id:"phys6-103", node:"p6-L-def", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A067_16_26.jpg" alt="講義題圖">`,
 ans:"E",
 sol:`<p><b>觀念：</b>L＝m v d：最高點速度水平，力臂＝最大高度 H。</p><p><b>列式與結果：</b></p><p>v<sub>x</sub> ＝ 25cos53° ＝ 15、v<sub>y</sub> ＝ 20；最大高度 H ＝ 20²/20 ＝ 20 m<br />
最高點速度水平，對原點的力臂 ＝ H ⇒ L ＝ m v<sub>x</sub> H ＝ 2 × 15 × 20 ＝ <strong>600</strong></p><p><b>答案：</b>E（選項見題圖）</p><p><b>易錯：</b>直接用 v0 而非水平分速 vx，或用總速率與拋射角的錯誤分量。</p>`},
{id:"phys6-104", node:"p6-L-circ", lv:3, src:"講義", type:"multi",
 stem:`<p>（多選）</p><img src="img/phys6/A064_31_52.jpg" alt="講義題圖">`,
 ans:"AD",
 sol:`<p><b>觀念：</b>圓周運動：L＝mvr，方向由右手定則決定；張力沿繩通過圓心，對圓心力矩為零，重力力矩決定 L 的變化率。</p><p><b>列式與結果：</b></p><ul>
<li>(A) ○ 張力沿繩通過 O，力矩為零</li>
<li>(B) ✗ 順時針轉 ⇒ 角動量<strong>垂直進入紙面</strong></li>
<li>(C) ✗ 最低點 S 速率最大，角動量 mvr 最大</li>
<li>(D) ○ 重力力矩 ＝ mg × (水平距離)；P 的水平距離 ＝ r 最大</li>
<li>(E) ✗ 角動量變化率 ＝ 力矩；S 在 O 正下方，重力力矩為 0</li>
</ul><p><b>答案：</b>AD（選項見題圖）</p><p><b>易錯：</b>最低點重力力矩為 0，不是最大；速率最大處 L 最大不代表力矩最大。</p>`},
{id:"phys6-105", node:"p6-L-circ", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A066_76_97.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>圓周運動：向心力＝mω²r，角動量＝mr²ω。</p><p><b>列式與結果：</b></p><p>向心力 mω²r：甲 2mR、乙 mR、丙 2mR ⇒ 乙最小<br />
角動量 mr²ω：甲 2mR²、乙 mR²、丙 4mR² ⇒ 乙最小</p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>只比較半徑或質量，不兩者都帶入。</p>`},
{id:"phys6-106", node:"p6-L-ref", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A064_82_95.jpg" alt="講義題圖">`,
 ans:"丙（及正對面的左側點）",
 sol:`<p><b>觀念：</b>角動量變化率＝合力對參考點的力矩，力臂愈大力矩愈大。</p><p><b>列式與結果：</b></p><p>參考點取在圓上的丁。角動量變化率 ＝ 合力（向心力）對丁的力矩。<br />
向心力作用線一定通過圓心 O；丁到這條線的距離最大（＝ R）的時候，是質點位在與 O丁 垂直的位置 ⇒ 圓的左、右兩側，選項中為 <strong>丙</strong>。</p><p><b>答案：</b>丙（及正對面的左側點）</p><p><b>易錯：</b>把圓周運動的參考點當成圓心；題目的參考點在圓周上。</p>`},
{id:"phys6-107", node:"p6-Lc-central", lv:3, src:"106指考", type:"multi",
 stem:`<p>（多選）</p><img src="img/phys6/A067_69_95.jpg" alt="講義題圖">`,
 ans:"BDE",
 sol:`<p><b>觀念：</b>錐動擺：張力與重力的合力指向圓心 O，對 O 的力矩為零，角動量守恆。</p><p><b>列式與結果：</b></p><ul>
<li>(A) ✗ 向心力是張力的水平分量 F sinθ</li>
<li>(B) ○ 鉛直方向沒有加速度</li>
<li>(C) ✗ 合力水平指向 O，不是沿擺線</li>
<li>(D) ○</li>
<li>(E) ○ 兩個力都作用在擺錘上，合力指向 O，對 O 的力矩 r × F<sub>合</sub> ＝ 0 ⇒ 角動量守恆</li>
</ul><p><b>答案：</b>BDE（選項見題圖）</p><p><b>易錯：</b>把向心力當成張力本身；向心力是張力的水平分量。</p>`},
{id:"phys6-108", node:"p6-Lc-hole", lv:3, src:"講義", type:"multi",
 stem:`<p>（多選）</p><img src="img/phys6/A065_9_33.jpg" alt="講義題圖">`,
 ans:"AC",
 sol:`<p><b>觀念：</b>繩穿小孔：拉力過小孔 ⇒ 力矩 0，角動量 mvr 守恆；半徑減半，v 變 2 倍，ω 變 4 倍。</p><p><b>列式與結果：</b></p><p>(A) ○ M<sub>1</sub>g ＝ mrω² ⇒ M<sub>1</sub> ＝ mrω²/g<br />
繩的拉力通過小孔 ⇒ 角動量守恆：半徑減半，mvr 不變 ⇒ v 變 2 倍，ω ＝ v/r 變 <strong>4 倍</strong></p>
<ul>
<li>(B) ✗ 張力通過中心，力矩為零</li>
<li>(C) ○ M<sub>2</sub>g ＝ m(2v)²/(r/2) ＝ 8mv²/r ＝ 8M<sub>1</sub>g</li>
<li>(D) ✗ 速率 2 倍，動能 4 倍</li>
<li>(E) ✗ 角速度變為 4ω</li>
</ul><p><b>答案：</b>AC（選項見題圖）</p><p><b>易錯：</b>把 ω 變 2 倍；ω＝v/r，半徑與速率都變，故為 4 倍。</p>`},
{id:"phys6-109", node:"p6-Lc-hole", lv:2, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A065_62_76.jpg" alt="講義題圖">`,
 ans:"3√(MgR/m)",
 sol:`<p><b>觀念：</b>懸掛重物提供向心力：Mg＝mv²/R；拉近後用 mvr 守恆求 v。</p><p><b>列式與結果：</b></p><p>原本 Mg ＝ mv²/R ⇒ v ＝ √(MgR/m)<br />
角動量守恆 mvR ＝ mv'(R/3) ⇒ v' ＝ <strong>3v ＝ 3√(MgR/m)</strong></p><p><b>答案：</b>3√(MgR/m)</p><p><b>易錯：</b>忘了拉近後向心力要重新平衡。</p>`},
{id:"phys6-110", node:"p6-Lc-hole", lv:3, src:"講義", type:"fill",
 stem:`<img src="img/phys6/A065_82_90.jpg" alt="講義題圖">`,
 ans:"R/2",
 sol:`<p><b>觀念：</b>拉力變為 8 倍時：m v²/r＝8Mg，且 v＝vR/r（角動量守恆）。</p><p><b>列式與結果：</b></p><p>新半徑 r，角動量守恆 v' ＝ vR/r：m(vR/r)²/r ＝ 8Mg ＝ 8mv²/R ⇒ r³ ＝ R³/8 ⇒ r ＝ R/2<br />
重物下降 R − R/2 ＝ <strong>R/2</strong></p><p><b>答案：</b>R/2</p><p><b>易錯：</b>只用向心力公式，忘了角動量守恆。</p>`},
{id:"phys6-111", node:"p6-Lc-hole", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A066_42_54.jpg" alt="講義題圖">`,
 ans:"A",
 sol:`<p><b>觀念：</b>拉力過小孔 ⇒ 角動量守恆：mv₁r₁＝mv₂r₂。</p><p><b>列式與結果：</b></p><p>拉力通過小孔，角動量守恆：mv<sub>1</sub>r<sub>1</sub> ＝ mv(r<sub>1</sub>/2) ⇒ <strong>v ＝ 2v<sub>1</sub></strong></p><p><b>答案：</b>A（選項見題圖）</p><p><b>易錯：</b>誤以為速率不變；半徑變小速率變大。</p>`},
{id:"phys6-112", node:"p6-Lc-skater", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A066_26_42.jpg" alt="講義題圖">`,
 ans:"B",
 sol:`<p><b>觀念：</b>騰空後不受外力矩，角動量守恆；兩手收攏轉動慣量變小，ω 變大。</p><p><b>列式與結果：</b></p><p>騰空後不受外力矩，角動量守恆 L<sub>1</sub> ＝ L<sub>2</sub>；兩手收攏轉動慣量變小 ⇒ ω 變大，<strong>ω<sub>1</sub> ＜ ω<sub>2</sub></strong></p><p><b>答案：</b>B（選項見題圖）</p><p><b>易錯：</b>只看到手收攏就以為角動量變大；L 不變，是 ω 變大。</p>`},
{id:"phys6-113", node:"p6-Lc-skater", lv:3, src:"講義", type:"single",
 stem:`<img src="img/phys6/A067_29_43.jpg" alt="講義題圖"><img src="img/phys6/A067_43_51.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>系統鉛直方向不受外力矩，總角動量守恆；車輪翻轉後 L→−L，人與椅必須得 +2L。</p><p><b>列式與結果：</b></p><p>系統鉛直方向不受外力矩，總角動量守恆 ＝ L（向上）。<br />
車輪翻轉後變成 −L ⇒ 小玲＋轉椅必須得到 ＋2L（向上）⇒ 從上往下看<strong>逆時針</strong>轉動（和車輪原本方向相同）。</p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>只看車輪，忘了人與椅的角動量也要列入守恆。</p>`},
{id:"phys6-114", node:"p6-Lc-area", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A067_7_15.jpg" alt="講義題圖">`,
 ans:"C",
 sol:`<p><b>觀念：</b>面積速率 ΔA/Δt＝L/(2m)，所以 L＝2m×面積速率。</p><p><b>列式與結果：</b></p><p>L ＝ 2m × (面積速率) ＝ 2 × 2 × 12 ＝ <strong>48 kg·m²/s</strong></p><p><b>答案：</b>C（選項見題圖）</p><p><b>易錯：</b>忘了乘 2：L＝2m(ΔA/Δt)。</p>`},
{id:"phys6-115", node:"p6-Lc-area", lv:2, src:"講義", type:"single",
 stem:`<img src="img/phys6/A066_17_26.jpg" alt="講義題圖">`,
 ans:"B",
 sol:`<p><b>觀念：</b>面積速率與角動量成正比：A＝L/(2m)。</p><p><b>列式與結果：</b></p><p>面積速率 A ＝ L/(2m) ⇒ <strong>L ＝ 2mA</strong></p><p><b>答案：</b>B（選項見題圖）</p><p><b>易錯：</b>把面積速率當成 L 本身。</p>`}
]);
