# -*- coding: utf-8 -*-
import json, re, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from extras import EX

ROOT = Path(__file__).resolve().parents[4]
SRC = ROOT / "_src" / "units" / "physics-6講.src.html"
IMG = ROOT / "physics" / "img"
OUT_IMG = ROOT / "review" / "img" / "physh"
OUT_IMG.mkdir(parents=True, exist_ok=True)

# 取 CROPS 頁碼
src_py = (ROOT / "_src" / "build_physics_6講.py").read_text(encoding="utf-8")
m = re.search(r"CROPS = (\{.*?\n\})", src_py, re.S)
CROPS = eval(m.group(1))

SECS = {"s1": "一、動量與衝量", "s2": "二、質點系統運動", "s3": "三、動量守恆定律",
        "s4": "四、角動量", "s5": "五、物理量的因次"}
PFX = {"a": "s1", "b": "s2", "c": "s3", "d": "s4", "e": "s5"}
NODE = {"s1": "physh-momentum", "s2": "physh-cm", "s3": "physh-conserve", "s4": "physh-angular", "s5": "physh-dim"}

lines = SRC.read_text(encoding="utf-8").splitlines()
qs, i, n = [], 0, 0
firstseen = set()
while i < len(lines):
    ln = lines[i]
    if ln.startswith("@Q "):
        key, label, title, kind = [x.strip() for x in ln[3:].split("|")]
        body = []
        i += 1
        while lines[i].strip() != "@END":
            body.append(lines[i]); i += 1
        ans = ""; rest = []
        for l in body:
            if l.startswith("ANS:"): ans = l[4:].strip()
            else: rest.append(l)
        sec = PFX[key[0]]
        node = NODE[sec]
        page = CROPS[key][0] + 128
        fn = "L6_%s_p%d.jpg" % (key, page)
        shutil.copyfile(IMG / fn, OUT_IMG / fn)
        group = "%s｜%s" % (SECS[sec], "例題" if kind == "ex" else "作業")
        if kind == "ex":
            lv = 1 if (node, "ex") not in firstseen else 2
        else:
            lv = 3 if ("B-" in label or "C-" in label or "※" in label) else 2
        firstseen.add((node, kind))
        n += 1
        stem = ('<p><b>%s</b>　%s（原講義 p.%d，題目為講義截圖）</p>'
                '<img src="img/physh/%s" alt="動量與角動量上課講義 第%d頁 %s %s">') % (label, title, page, fn, page, label, title)
        sol = EX.get(key, "") + "\n".join(rest)
        qs.append({"id": "physh-%03d" % n, "node": node, "lv": lv, "group": group,
                   "src": "講義 6講 %s（上課講義 p.%d）" % (label, page),
                   "type": "free" if key == "e_tab" else "fill",
                   "stem": stem, "ans": ans, "sol": sol,
                   "tags": ["例題"] if kind == "ex" else ["作業"]})
    i += 1

js = 'REVIEW.questions("physh", ' + json.dumps(qs, ensure_ascii=False, indent=1) + ');\n'
(ROOT / "review" / "data" / "physh.q.js").write_text(js, encoding="utf-8")

tree = {"t": "學校老師物理講義　動量與角動量",
        "n": "老師上課講義（印刷頁 129–158）的例題與回家作業，題目為講義截圖，附完整詳解。",
        "c": [
            {"id": "physh-momentum", "t": "一、動量與衝量（p.129–140）", "n": "J＝FΔt＝Δp；F–t 圖面積；平均力；流體、光子"},
            {"id": "physh-cm", "t": "二、質點系統運動（p.141–148）", "n": "質心位置、速度、加速度；ΣF外＝MA；質心系"},
            {"id": "physh-conserve", "t": "三、動量守恆定律（p.149–153）", "n": "外力合為 0 ⇒ P 不變；爆炸、跳車、碰撞"},
            {"id": "physh-angular", "t": "四、角動量（p.154–157）", "n": "L＝r×p；τ＝ΔL/Δt；連心力下角動量守恆"},
            {"id": "physh-dim", "t": "五、物理量的因次（p.158）", "n": "基本單位、導出單位與因次分析"}]}
mp = ('REVIEW.map("physh", {title:"學校老師物理講義　動量與角動量", subject:"物理", color:"#2f6fd1", tree:%s});\n'
      % json.dumps(tree, ensure_ascii=False, indent=1))
(ROOT / "review" / "data" / "physh.map.js").write_text(mp, encoding="utf-8")
print(n, "questions")
