# -*- coding: utf-8 -*-
"""高二上二段檢討：由 _src/exam2/<科>.src.txt 產生 exam2/<科>.html 與 exam2/index.html。

考卷原檔（唯讀）：E:\\家教備課\\男生\\二段檢討（物理、化學、生物 PDF；地科為「掃描全能王」PDF）。
_src/exam2/pages/*.jpg 是轉正後的 200dpi 灰階頁面（物理兩頁原檔橫放、地科第6頁倒置，已轉正）。
每題裁圖座標寫在 src 檔的 @Q 行（頁:左,上,右,下 皆為 0–1 比例），裁圖輸出到 exam2/img/。

格式見 _src/exam2/FORMAT.md。
  python _src/build_exam2.py                 重建全部
  python _src/build_exam2.py --preview phy_1:0.1,0.2,0.9,0.3 out.jpg   預覽一個裁切框
重跑安全：首頁卡片與 subjects.js 已加過就跳過。
"""
import html, re, sys, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRCDIR = ROOT / "_src" / "exam2"
PAGES = SRCDIR / "pages"
OUTDIR = ROOT / "exam2"
IMG = OUTDIR / "img"

SUBJ = [  # (代碼, 檔名, 名稱, 顏色, 圖示字, 考卷說明)
    ("phy", "phy.html", "物理", "#2f6fd1", "物", "動量與衝量・萬有引力・克卜勒定律（填充 25 格＋加分題 6 格）"),
    ("chem", "chem.html", "化學", "#0f7c7a", "化", "化學鍵：路易斯結構・混成・形狀與極性・分子間力（單選＋複選＋非選）"),
    ("bio", "bio.html", "生物", "#177245", "生", "遺傳學・DNA 構造與複製・基因表現・基因轉殖（單選＋閱讀題＋多選）"),
    ("earth", "earth.html", "地科", "#b3621b", "地", "板塊與地震・臺灣地質・火山・大氣分層與水氣（單選＋題組）"),
]
TITLE = "高二上二段檢討"

PARTS = [("K", "考的觀念", "k"), ("S", "推導與說理", "s"), ("T", "常見陷阱・易錯點", "t")]


def parse_box(spec):
    boxes = []
    for part in spec.split(";"):
        part = part.strip()
        if not part:
            continue
        pg, nums = part.split(":")
        x0, y0, x1, y1 = [float(v) for v in nums.split(",")]
        assert 0 <= x0 < x1 <= 1 and 0 <= y0 < y1 <= 1, part
        boxes.append((pg.strip(), x0, y0, x1, y1))
    return boxes


def crop_to(box, out):
    from PIL import Image
    pg, x0, y0, x1, y1 = box
    im = Image.open(PAGES / (pg + ".jpg"))
    w, h = im.size
    c = im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))
    if c.width > 1400:
        c = c.resize((1400, round(c.height * 1400 / c.width)))
    c.save(out, quality=80, optimize=True)
    return c.size


def esc(s):
    return html.escape(s, quote=True)


def parse_src(code):
    """回傳 blocks：('raw', html) / ('h2', id, title) / ('q', dict) / ('stem', dict)"""
    lines = (SRCDIR / (code + ".src.txt")).read_text(encoding="utf-8").splitlines()
    blocks, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("## "):
            sid, title = ln[3:].split("|", 1)
            blocks.append(("h2", sid.strip(), title.strip()))
        elif ln.startswith("@Q ") or ln.startswith("@STEM "):
            kind = "q" if ln.startswith("@Q ") else "stem"
            head = ln.split(" ", 1)[1]
            f = [x.strip() for x in head.split("|")]
            d = {"id": f[0], "label": f[1], "tag": f[2] if len(f) > 2 else "", "crop": f[3] if len(f) > 3 else ""}
            cur, buf = None, {}
            i += 1
            while lines[i].strip() != "@END":
                m = re.match(r"^(Q|ANS|STATUS|STU|K|S|T|NOTE):\s?(.*)$", lines[i])
                if m:
                    cur = m.group(1)
                    buf[cur] = [m.group(2)] if m.group(2) else []
                elif cur:
                    buf[cur].append(lines[i])
                i += 1
            for k, v in buf.items():
                d[k] = "\n".join(v).strip()
            blocks.append((kind, d))
        else:
            blocks.append(("raw", ln))
        i += 1
    return blocks


def render_imgs(code, d):
    if not d.get("crop"):
        return ""
    tags = []
    for n, box in enumerate(parse_box(d["crop"])):
        name = "%s_%s%s.jpg" % (code, re.sub(r"[^0-9A-Za-z_-]", "_", d["id"]), "" if n == 0 else "_%d" % (n + 1))
        w, h = crop_to(box, IMG / name)
        tags.append('<img class="qimg" src="img/%s" width="%d" height="%d" loading="lazy" alt="原考卷 %s 第%s頁">'
                    % (name, w, h, esc(d["label"]), box[0].split("_")[1]))
    return '<details class="orig"><summary>看原考卷截圖（含學生手寫）</summary><div class="qimgs">%s</div></details>' % "".join(tags)


def status_of(d):
    st = d.get("STATUS", "ok").strip()
    return (not st.startswith("ok")), st


def render_q(code, d):
    pending, st = status_of(d)
    badge = '<span class="pend">待確認</span>' if pending else ""
    parts = []
    for key, name, cls in PARTS:
        if d.get(key):
            parts.append('<div class="part part-%s"><div class="part-h">%s</div>%s</div>' % (cls, name, d[key]))
    note = ""
    if pending:
        why = st.split("｜", 1)[1] if "｜" in st else d.get("NOTE", "")
        note = '<div class="pend-note"><b>待確認</b>%s</div>' % why
    stu = '<div class="stu"><b>學生作答</b>%s</div>' % d["STU"] if d.get("STU") else ""
    return ('<article class="q" id="%s-%s">\n<header class="qh"><span class="qn">%s</span><span class="qtag">%s</span>%s'
            '<button class="mark" title="標記不會">☆</button></header>\n<div class="qtext">%s</div>\n%s\n'
            '<details class="sol"><summary><span class="sum-show">看答案與詳解</span><span class="sum-hide">收起</span></summary>\n'
            '<div class="ans"><b>答</b>%s</div>\n%s%s<div class="exp">%s</div>\n</details>\n</article>'
            % (code, esc(d["id"]), esc(d["label"]), esc(d["tag"]), badge, d.get("Q", ""), render_imgs(code, d),
               d.get("ANS", ""), note, stu, "\n".join(parts)))


def render_stem(code, d):
    return ('<section class="stem" id="%s-%s"><div class="stem-h">%s</div><div class="qtext">%s</div>%s</section>'
            % (code, esc(d["id"]), esc(d["label"]), d.get("Q", ""), render_imgs(code, d)))


def build_subject(idx, base_head, script):
    code, fname, name, color, ic, desc = SUBJ[idx]
    blocks = parse_src(code)
    out, toc, qs = [], [], []
    for b in blocks:
        if b[0] == "h2":
            toc.append((b[1], b[2]))
            out.append('<h2 class="section" id="%s">%s</h2>' % (b[1], b[2]))
        elif b[0] == "q":
            qs.append(b[1])
            out.append(render_q(code, b[1]))
        elif b[0] == "stem":
            out.append(render_stem(code, b[1]))
        else:
            out.append(b[1])
    pend = [d for d in qs if status_of(d)[0]]
    ids = [d["id"] for d in qs]
    assert len(ids) == len(set(ids)), "%s: 重複題號 %s" % (code, ids)
    # 側欄
    nav = ['<nav class="side" id="side"><a class="brand" href="index.html">%s<small>各科題目・答案・詳解</small></a>'
           '<div class="nch">段考科目</div><ul>' % TITLE]
    for j, s in enumerate(SUBJ):
        if j == idx:
            sub = "".join('<li><a href="#%s">%s</a></li>' % t for t in toc)
            nav.append('<li><a class="on" href="%s"><span>%s</span>%s二段考卷</a><ul class="subtoc">%s</ul></li>' % (s[1], s[4], s[2], sub))
        else:
            nav.append('<li><a href="%s"><span>%s</span>%s二段考卷</a></li>' % (s[1], s[4], s[2]))
    nav.append('</ul><div class="nch">其他</div><ul><li><a href="../index.html"><span>⌂</span>回科目首頁</a></li></ul></nav>')
    prev = SUBJ[idx - 1] if idx > 0 else None
    nxt = SUBJ[idx + 1] if idx + 1 < len(SUBJ) else None
    pager = '<div class="pager">%s%s</div>' % (
        '<a href="%s">← %s二段考卷</a>' % (prev[1], prev[2]) if prev else '<a href="index.html">← 二段檢討總覽</a>',
        '<a href="%s">%s二段考卷 →</a>' % (nxt[1], nxt[2]) if nxt else '<a href="index.html">二段檢討總覽 →</a>')
    head = re.sub(r"<title>.*?</title>", "<title>%s二段考卷檢討｜%s</title>" % (name, TITLE), base_head)
    page = (head + EXTRA_CSS + "</style></head>\n<body>\n"
            '<button class="menu" id="menu" aria-label="目錄">☰ 目錄</button>\n' + "".join(nav) +
            '<main class="main"><header class="uh"><div class="crumb">%s・%s</div>\n'
            '<h1><span class="uid">%s</span>%s 二段考卷：逐題答案與詳解</h1>\n'
            '<div class="tools"><span class="cnt">共 %d 題%s</span>'
            '<button id="openAll">全部展開答案</button><button id="closeAll">全部收起</button>'
            '<button id="onlyMarked">只看☆標記題</button></div></header>\n<div class="content">\n%s\n</div>%s</main>\n'
            '<div class="lightbox" id="lb"><img alt=""></div>\n%s<script src="../subjects.js"></script></body></html>\n'
            % (TITLE, desc, ic, name, len(qs), "（%d 題待確認）" % len(pend) if pend else "", "\n".join(out), pager, script))
    (OUTDIR / fname).write_text(page, encoding="utf-8")
    return {"subject": name, "file": "exam2/" + fname, "questions": len(qs),
            "pending": [{"id": d["id"], "label": d["label"], "why": status_of(d)[1]} for d in pend]}


EXTRA_CSS = """
.content .qtext{margin:4px 0 10px;line-height:1.85}
.content .qtext .opts{display:block;margin-top:4px}
.content details.orig{margin:0 0 10px}
.content details.orig>summary{cursor:pointer;color:var(--muted);font-size:14px}
.content .qh .pend{background:var(--warn-soft);color:var(--warn);border-radius:999px;padding:1px 10px;font-size:13px;font-weight:700;margin-left:6px}
.content .pend-note{background:var(--warn-soft);border-left:4px solid var(--warn);border-radius:8px;padding:8px 12px;margin:8px 0}
.content .pend-note b{color:var(--warn);margin-right:8px}
.content .stu{background:var(--sum-soft);border-radius:8px;padding:6px 12px;margin:8px 0;font-size:15px}
.content .stu b{color:var(--sum);margin-right:8px}
.content .part{margin:10px 0;padding:8px 12px;border-radius:10px;border-left:4px solid var(--line)}
.content .part-h{font-weight:700;font-size:14px;margin-bottom:4px}
.content .part-k{border-color:var(--accent);background:var(--accent-soft)}.content .part-k .part-h{color:var(--accent)}
.content .part-s{border-color:var(--ex)}.content .part-s .part-h{color:var(--ex)}
.content .part-t{border-color:var(--warn);background:var(--warn-soft)}.content .part-t .part-h{color:var(--warn)}
.content .part p{margin:4px 0}
.content .eq{font-size:1.05em;margin:6px 0;padding:4px 10px;background:var(--ex-soft);border-radius:8px;overflow-x:auto}
.content .stem{margin:18px 0 10px;padding:12px 14px;border:1px dashed var(--line);border-radius:12px;background:var(--paper)}
.content .stem-h{font-weight:700;color:var(--sum);margin-bottom:4px}
.content table{max-width:100%;overflow-x:auto;display:block}
"""

INDEX_TMPL = """<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(title)s</title>
<link rel="icon" href="../favicon.svg">
<style>
:root{--bg:#f6f4ef;--paper:#fffdf9;--ink:#23272e;--muted:#6b7280;--line:#e4dfd4;--c:#c2410c}
@media (prefers-color-scheme:dark){:root{--bg:#16181c;--paper:#1f2227;--ink:#e7e5e0;--muted:#9aa1ab;--line:#33373e;--c:#fb923c}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.7 "Noto Sans TC","Microsoft JhengHei","PingFang TC",system-ui,sans-serif}
main{max-width:860px;margin:0 auto;padding:36px 16px 60px}
.back{color:var(--muted);text-decoration:none;font-size:14px}.back:hover{color:var(--c)}
h1{font-size:28px;margin:8px 0 4px}.lead{color:var(--muted);margin:0 0 24px}
.list{display:grid;gap:14px}
.list a{display:flex;gap:14px;align-items:center;padding:16px 18px;border-radius:14px;background:var(--paper);
  border:1px solid var(--line);border-left:5px solid var(--k);color:inherit;text-decoration:none}
.list a:hover{border-color:var(--k)}
.list b{width:44px;height:44px;border-radius:12px;background:var(--k);color:#fff;display:grid;place-items:center;font-size:20px;flex:none}
.list span{flex:1}.list strong{display:block}.list small{color:var(--muted)}
.list i{font-style:normal;color:var(--k);font-weight:700;white-space:nowrap}
.note{margin-top:26px;padding:14px 16px;border-radius:12px;background:var(--paper);border:1px solid var(--line);font-size:15px}
.note h2{font-size:17px;margin:0 0 6px}.note ul{margin:4px 0;padding-left:20px}
</style></head><body><main>
<a class="back" href="../index.html">← 回科目首頁</a>
<h1>%(title)s</h1>
<p class="lead">115 學年度上學期第二次段考：各科考卷逐題收錄題目、正確答案與詳解（觀念 → 推導 → 易錯點），可對照原考卷截圖與學生作答。</p>
<div class="list">
%(items)s
</div>
<div class="note"><h2>使用說明</h2><ul>
<li>每題先看題目自己想，再點「看答案與詳解」。不會的按 ☆ 標記，之後用「只看☆標記題」複習。</li>
<li>答案是依題目本身推導所得，<b>不是</b>照抄學生手寫；標「待確認」的題目代表原卷看不清或答案有爭議，請以老師公布的答案為準。</li>
<li>「學生作答」是從考卷上的手寫辨識，僅供檢討參考。</li>
</ul></div>
</main></body></html>
"""


def build_index(stats):
    items = []
    for s, st in zip(SUBJ, stats):
        p = len(st["pending"])
        items.append('<a href="%s" style="--k:%s"><b>%s</b><span><strong>%s 二段考卷</strong><small>%s</small></span>'
                     '<i>%d 題%s →</i></a>' % (s[1], s[3], s[4], s[2], s[5], st["questions"], "・%d 待確認" % p if p else ""))
    (OUTDIR / "index.html").write_text(INDEX_TMPL % {"title": TITLE, "items": "\n".join(items)}, encoding="utf-8")


def link_home(stats):
    p = ROOT / "index.html"
    s = p.read_text(encoding="utf-8")
    total = sum(x["questions"] for x in stats)
    card = ('<!-- exam2-home START --><section class="card" style="--c:#c2410c">\n'
            '<a class="head" href="exam2/index.html"><b class="ic">考</b><span><strong>%s</strong><small>4 科考卷 · %d 題逐題詳解</small></span><i>開啟 →</i></a>\n'
            '<div class="units"><details><summary>各科考卷<em>4</em></summary><ul>%s</ul></details></div></section><!-- exam2-home END -->'
            % (TITLE, total, "".join('<li><a href="exam2/%s"><span>%s</span>%s二段考卷（%d 題）</a></li>' % (x[1], x[2], x[2], st["questions"]) for x, st in zip(SUBJ, stats))))
    if "<!-- exam2-home START -->" in s:
        s = re.sub(r"<!-- exam2-home START -->.*?<!-- exam2-home END -->", lambda m: card, s, flags=re.S)
    else:
        anchor = "<!-- mindmap-home START -->"
        assert anchor in s
        s = s.replace(anchor, card + anchor, 1)
    p.write_text(s, encoding="utf-8")
    # 科目切換下拉
    sj = ROOT / "subjects.js"
    t = sj.read_text(encoding="utf-8")
    if '"exam2"' not in t:
        t = t.replace('{ dir: "earth", name: "地球科學" }', '{ dir: "earth", name: "地球科學" },\n    { dir: "exam2", name: "%s" }' % TITLE, 1)
        sj.write_text(t, encoding="utf-8")


def main():
    if "--preview" in sys.argv:
        i = sys.argv.index("--preview")
        crop_to(parse_box(sys.argv[i + 1])[0], sys.argv[i + 2])
        return
    IMG.mkdir(parents=True, exist_ok=True)
    for f in IMG.glob("*.jpg"):
        f.unlink()  # 只清本頁自己產生的裁圖
    base = (ROOT / "physics" / "u6講.html").read_text(encoding="utf-8")
    base_head = base[:base.find("</style>")]
    s0 = base.find("<script>", base.rfind("</main>"))
    script = base[s0:base.find("</script>", s0) + 9]
    script = script.replace('var KEY = "chem2-marked";', 'var KEY = "exam2-marked";') + "\n"
    stats = []
    for idx, s in enumerate(SUBJ):
        if (SRCDIR / (s[0] + ".src.txt")).exists():
            stats.append(build_subject(idx, base_head, script))
        else:
            stats.append({"subject": s[2], "file": None, "questions": 0, "pending": []})
    build_index(stats)
    link_home(stats)
    (SRCDIR / "stats.json").write_text(json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8")
    for st in stats:
        print("%s：%d 題，待確認 %d" % (st["subject"], st["questions"], len(st["pending"])))


if __name__ == "__main__":
    main()
