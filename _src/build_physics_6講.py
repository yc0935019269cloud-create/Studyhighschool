# -*- coding: utf-8 -*-
"""物理第6單元「6講 上課講義」：由 _src/units/physics-6講.src.html 產生 physics/u6講.html。

來源：物理講義.pdf（動量與角動量上課講義，印刷頁 129–158）。
題目截圖在 physics/img/L6_*.jpg（裁切座標見 CROPS；要重裁時執行 --crop，需要 PyMuPDF、Pillow 與原 PDF）。
同時把本頁加進所有物理頁側欄、physics/index、首頁，並串好 6題 → 6講 → 7 的上下頁。重跑是安全的（已加過就跳過）。
"""
import html, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHY = ROOT / "physics"
SRC = ROOT / "_src" / "units" / "physics-6講.src.html"
OUT = PHY / "u6講.html"
PDF = ROOT / "物理講義.pdf"
FILE = "u6講.html"
UID, NAME = "6講", "上課講義：例題與作業全解"
TITLE = "6講 上課講義：動量與角動量（例題與作業全解）"

# key: (PDF頁, 上緣比例, 下緣比例)；印刷頁 ＝ PDF頁 ＋ 128
CROPS = {
    'a_ex1': (1, .625, .755), 'a_ex2': (2, .535, .705), 'a_ex3': (3, .495, .69), 'a_ex4': (4, .23, .375),
    'a_ex5': (4, .46, .675), 'a_ex6': (5, .035, .16), 'a_ex7': (5, .355, .47), 'a_h1': (5, .59, .945),
    'a_h2': (6, .045, .435), 'a_h3': (6, .49, .775), 'a_h4': (7, .045, .335), 'a_h5': (7, .435, .605),
    'a_h6': (7, .73, .79), 'a_h7': (8, .055, .12), 'a_h8': (8, .26, .315), 'a_h9': (8, .46, .52),
    'a_h10': (8, .66, .785), 'a_h11': (9, .035, .13), 'a_h12': (9, .295, .375), 'a_h13': (9, .545, .675),
    'a_b1': (10, .04, .175), 'a_b2': (10, .335, .425), 'a_b3': (10, .615, .675), 'a_c1': (11, .04, .24),
    'a_c2': (11, .525, .635), 'a_c3': (12, .04, .195), 'a_c4': (12, .48, .74), 'a_x1': (12, .755, .91),
    'b_1': (13, .235, .415), 'b_1b': (13, .505, .58), 'b_2': (13, .655, .78), 'b_ex3': (14, .495, .665),
    'b_ex4': (15, .705, .805), 'b_ex5': (16, .035, .095), 'b_ex6': (16, .405, .61), 'b_ex7': (17, .035, .095),
    'b_ex8': (17, .58, .795), 'b_ex9': (18, .04, .205), 'b_h1': (18, .495, .575), 'b_h2': (18, .68, .805),
    'b_h3': (19, .045, .155), 'b_h4': (19, .285, .485), 'b_h5': (19, .635, .78), 'b_b1': (20, .04, .225),
    'b_b2': (20, .375, .5), 'b_b3': (20, .67, .795), 'c_ex1': (22, .045, .285), 'c_ex2': (22, .505, .585),
    'c_ex3': (22, .73, .785), 'c_ex4': (23, .045, .12), 'c_ex5': (23, .275, .375), 'c_ex5b': (23, .525, .585),
    'c_ex6': (23, .64, .735), 'c_h1': (24, .04, .145), 'c_h2': (24, .295, .375), 'c_h3': (24, .525, .65),
    'c_h4': (24, .755, .835), 'c_b1': (25, .04, .145), 'c_b2': (25, .35, .495), 'c_x1': (25, .74, .845),
    'd_ex1': (26, .805, .875), 'd_ex2': (27, .05, .135), 'd_ex3': (28, .035, .195), 'd_ex4': (27, .575, .75),
    'd_h1': (29, .035, .235), 'd_h2': (29, .415, .56), 'd_b1': (29, .74, .89), 'e_tab': (30, .39, .875),
}


def img_name(key):
    return "L6_%s_p%d.jpg" % (key, CROPS[key][0] + 128)


def crop():
    import fitz
    from PIL import Image
    doc = fitz.open(str(PDF))
    for key, (pg, y0, y1) in CROPS.items():
        p = doc[pg - 1]
        r = p.rect
        clip = fitz.Rect(r.width * .04, r.height * y0, r.width * .975, r.height * y1)
        z = 1400 / clip.width
        pm = p.get_pixmap(clip=clip, matrix=fitz.Matrix(z, z), colorspace=fitz.csGRAY)
        Image.frombytes('L', (pm.width, pm.height), pm.samples).save(PHY / "img" / img_name(key), quality=78, optimize=True)


def img_tag(key):
    from PIL import Image
    w, h = Image.open(PHY / "img" / img_name(key)).size
    page = CROPS[key][0] + 128
    return ('<img class="qimg" src="img/%s" width="%d" height="%d" loading="lazy" alt="動量與角動量上課講義 第%d頁" '
            'data-page="上課講義 p.%d">' % (img_name(key), w, h, page, page))


def render_q(head, body, n):
    key, label, tag, kind = [x.strip() for x in head.split("|")]
    ans, rest = "", []
    for line in body:
        if line.startswith("ANS:"):
            ans = line[4:].strip()
        else:
            rest.append(line)
    cls = "q-ex" if kind == "ex" else "q-pr"
    return ('<article class="q %s" id="L6-%s">\n<header class="qh"><span class="qn">%s</span><span class="qtag">%s</span>'
            '<button class="mark" title="標記不會">☆</button></header>\n<div class="qimgs">%s</div>\n'
            '<details class="sol"><summary><span class="sum-show">看答案與詳解</span><span class="sum-hide">收起</span></summary>\n'
            '<div class="ans"><b>答</b>%s</div>\n<div class="exp"><b class="exp-h">解</b>%s</div>\n</details>\n</article>'
            % (cls, key, html.escape(label), html.escape(tag), img_tag(key), ans, "\n".join(rest)))


def build_content():
    lines = SRC.read_text(encoding="utf-8").splitlines()
    out, toc, i, nq = [], [], 0, 0
    first = True
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("## "):
            sid, title = ln[3:].split("|", 1)
            toc.append((sid, title))
            out.append('<h2 class="section" id="%s">%s</h2>' % (sid, title))
        elif ln.startswith("### "):
            out.append("<h3>%s</h3>" % ln[4:])
        elif ln.startswith("@Q "):
            body = []
            i += 1
            while lines[i].strip() != "@END":
                body.append(lines[i])
                i += 1
            out.append(render_q(ln[3:], body, nq))
            nq += 1
        else:
            out.append(ln)
        i += 1
    return "\n".join(out), toc, nq


def nav_li(on=False, toc=None):
    if not on:
        return '<li><a href="%s"><span>%s</span>%s</a></li>' % (FILE, UID, NAME)
    sub = "".join('<li><a href="#%s">%s</a></li>' % t for t in toc)
    return '<li><a class="on" href="%s"><span>%s</span>%s</a><ul class="subtoc">%s</ul></li>' % (FILE, UID, NAME, sub)


U6_HEAD = '<div class="nch">第6單元　動量與角動量</div><ul>'
U7_HEAD = '</ul><div class="nch">第7單元'


def add_to_nav(s, li):
    i = s.find(U6_HEAD)
    j = s.find(U7_HEAD, i)
    if i < 0 or j < 0:
        return s
    return s[:j] + li + s[j:]


def main():
    if "--crop" in sys.argv:
        crop()
    content, toc, nq = build_content()
    base = (PHY / "u6.html").read_text(encoding="utf-8")
    head = base[:base.find("</style>")]
    head = re.sub(r"<title>.*?</title>", "<title>%s｜選修物理</title>" % TITLE, head)
    head += (".content .eq{font-size:1.05em;text-align:center;margin:10px 0;padding:6px 10px;background:var(--ex-soft);border-radius:10px}\n"
             ".content .exp .eq{text-align:left;background:none;padding:0}\n</style></head>\n<body>\n"
             '<button class="menu" id="menu" aria-label="目錄">☰ 目錄</button>\n')
    nav = base[base.find('<nav class="side"'):base.find("</nav>") + 6]
    nav = re.sub(r'<a class="on" href="u6\.html">(.*?)</a><ul class="subtoc">.*?</ul></li>', r'<a href="u6.html">\1</a></li>', nav)
    nav = nav.replace(' class="on"', "")
    nav = nav.replace(nav_li(), "")
    nav = add_to_nav(nav, nav_li(True, toc))
    s0 = base.find("<script>", base.rfind("</main>"))
    script = base[s0:base.find("/* 動畫解框架", s0)].rstrip() + "\n</script>\n"
    page = (head + nav +
            '<main class="main"><header class="uh"><div class="crumb">第6單元 動量與角動量</div>\n'
            '<h1><span class="uid">%s</span>上課講義：動量與角動量</h1>\n'
            '<div class="tools"><span class="cnt">本講義 %d 張題卡（例題＋回家作業）</span>'
            '<button id="openAll">全部展開答案</button><button id="closeAll">全部收起</button>'
            '<button id="onlyMarked">只看☆標記題</button></div></header>\n<div class="content">\n%s\n</div>'
            '<div class="pager"><a href="u6題.html">← 6題 用題目學會動量與角動量</a><a href="u7.html">7 功與能量 →</a></div></main>\n'
            '<div class="lightbox" id="lb"><img alt=""></div>\n%s<script src="../subjects.js"></script></body></html>\n'
            % (UID, nq, content, script))
    OUT.write_text(page, encoding="utf-8")

    # 其他物理頁側欄
    for f in PHY.glob("*.html"):
        if f.name == FILE:
            continue
        s = f.read_text(encoding="utf-8")
        if FILE in s or U6_HEAD not in s:
            continue
        f.write_text(add_to_nav(s, nav_li()), encoding="utf-8")
    # 上下頁
    for f, old, new in [
        ("u6題.html", '<a href="u7.html">7 功與能量 →</a></div>', '<a href="u6講.html">6講 上課講義：例題與作業全解 →</a></div>'),
        ("u7.html", '<a href="u6題.html">← 6題 用題目學會動量與角動量</a>', '<a href="u6講.html">← 6講 上課講義：例題與作業全解</a>'),
    ]:
        p = PHY / f
        s = p.read_text(encoding="utf-8")
        pg = s[s.find('<div class="pager">'):]
        if old in pg:
            s = s[:s.find('<div class="pager">')] + pg.replace(old, new, 1)
            p.write_text(s, encoding="utf-8")
    # physics/index 卡片
    p = PHY / "index.html"
    s = p.read_text(encoding="utf-8")
    card = '<li><a href="u6題.html"><b>6題</b> 用題目學會動量與角動量<em>87 題</em></a></li>'
    if '<a href="u6講.html"><b>' not in s and card in s:
        s = s.replace(card, card + '<li><a href="%s"><b>%s</b> %s<em>%d 題</em></a></li>' % (FILE, UID, NAME, nq), 1)
        p.write_text(s, encoding="utf-8")
    # 首頁
    p = ROOT / "index.html"
    s = p.read_text(encoding="utf-8")
    li = '<li><a href="physics/u6題.html"><span>6題</span>用題目學會動量與角動量</a></li>'
    if "physics/u6講.html" not in s and li in s:
        s = s.replace(li, li + '<li><a href="physics/%s"><span>%s</span>%s</a></li>' % (FILE, UID, NAME), 1)
        s = s.replace("<summary>第6單元　動量與角動量<em>2</em>", "<summary>第6單元　動量與角動量<em>3</em>", 1)
        s = s.replace("10 個單元 · 22 份講義", "10 個單元 · 23 份講義", 1)
        p.write_text(s, encoding="utf-8")
    print("u6講.html：%d 張題卡、%d 節" % (nq, len(toc)))


if __name__ == "__main__":
    main()
