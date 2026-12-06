# -*- coding: utf-8 -*-
"""檢查 exam2/：連結與圖片存在、ID 不重複、每題有題目／答案／三段詳解、首頁入口存在。"""
import re, json, sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
errs, rep = [], {}
pages = sorted((ROOT / "exam2").glob("*.html"))
for p in pages:
    t = p.read_text(encoding="utf-8")
    ids = re.findall(r'\bid="([^"]+)"', t)
    if len(ids) != len(set(ids)):
        errs.append(p.name + ": duplicate ids")
    for v in re.findall(r'\b(?:href|src)="([^"]+)"', t):
        if v.startswith(("http", "data:", "mailto:", "javascript:", "#")):
            continue
        u = urlsplit(v)
        if u.path and not (p.parent / unquote(u.path)).exists():
            errs.append(p.name + ": missing " + v)
    qs = re.findall(r'<article class="q".*?</article>', t, re.S)
    if p.name != "index.html":
        bad = [i for i, q in enumerate(qs) if not (re.search(r'class="qtext">\s*\S', q) and re.search(r'class="ans"><b>答</b>\s*\S', q)
               and all('part-' + c in q for c in "kst") and 'class="qimg"' in q)]
        if bad:
            errs.append("%s: %d 題欄位不齊 %s" % (p.name, len(bad), bad[:5]))
        rep[p.name] = {"questions": len(qs), "pending": t.count('<span class="pend">'), "imgs": t.count('class="qimg"')}
home = (ROOT / "index.html").read_text(encoding="utf-8")
if 'href="exam2/index.html"' not in home:
    errs.append("首頁缺 exam2 入口")
rep["errors"] = errs
print(json.dumps(rep, ensure_ascii=False))
sys.exit(1 if errs else 0)
