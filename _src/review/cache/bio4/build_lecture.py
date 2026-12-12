# 由 lecture.json（parse.py 產生）轉成 review 題目格式 → lecture_q.json，並複製圖片到 review/img/bio4/
import re, json, shutil, os
ROOT = 'E:/家教備課/男生/總/Studyhighschool/'
C = ROOT + '_src/review/cache/bio4/'
data = json.load(open(C + 'lecture.json', encoding='utf8'))
byk = {d['page'] + ' ' + d['id']: d for d in data}

M6 = {1:'meselson',2:'code',3:'flow',4:'code',5:'chargaff',6:'nucleotide',7:'lac',8:'code',9:'enzyme',10:'extract',
 11:'meselson',12:'elong',13:'template',14:'central',16:'deletion',17:'enzyme',18:'proeuk',19:'rnatypes',20:'enzymes',
 21:'ribosome',22:'flow',23:'ori',24:'nucleotide',26:'chargaff',27:'template',28:'mutevo',29:'promoter',30:'processing',
 31:'nondisj',32:'trna',33:'code',34:'code',35:'code',36:'plant',37:'repair',38:'lagging',39:'avery',41:'pcr',42:'flow',
 43:'nondisj',44:'plant',45:'operon',47:'meselson',48:'rnatypes',49:'template',50:'elong',51:'central',52:'processing',
 53:'animal',54:'extract',55:'posttrans',56:'plasmid',58:'proeuk',59:'elong',68:'enzyme',69:'trna',70:'lagging',
 71:'frameshift',72:'pcr',73:'trp'}
MAP = {'u4-6 check-%d' % k: 'bio4-' + v for k, v in M6.items()}
MAP.update({
 'u4-1 check-1':'griffith','u4-1 check-2':'griffith','u4-1 check-4':'recomb',
 'u4-2 check-1':'nucleotide','u4-2 check-6':'central','u4-2 check-7':'rnatypes','u4-2 check-9':'53',
 'u4-3 check-1':'promoter','u4-3 check-3':'processing','u4-3 check-4':'promoter','u4-3 check-5':'lac','u4-3 check-6':'operon',
 'u4-3 check-7':'lac','u4-3 check-8':'lac','u4-3 check-9':'ribosome','u4-3 check-10':'proeuk',
 'u4-4 check-1':'nonsense','u4-4 check-3':'missense','u4-4 check-4':'nondisj','u4-4 check-5':'nondisj','u4-4 check-8':'eukreg',
 'u4-5 check-1':'pcr','u4-5 check-3':'pcr','u4-5 check-5':'plant','u4-5 check-7':'disease','u4-5 check-8':'disease',
 'u4-5 check-9':'enzyme','u4-5 check-10':'enzyme','u4-5 check-11':'extract','u4-5 check-12':'extract',
 'u4-5 check-13':'flow','u4-5 check-14':'flow'})
for k in list(MAP):
    if not MAP[k].startswith('bio4-'): MAP[k] = 'bio4-' + MAP[k]

copied = set()
def fiximg(h):
    def r(m):
        src = m.group(1)
        fn = os.path.basename(src)
        if fn not in copied:
            shutil.copy(ROOT + 'biology/img/' + fn, ROOT + 'review/img/bio4/' + fn); copied.add(fn)
        return 'src="img/bio4/' + fn + '"'
    return re.sub(r'src="(img/[^"]+)"', r, h)

def clean(h):
    h = fiximg(h)
    h = re.sub(r'<div class="qsum"><span class="qsum-h">小結</span>(.*?)</div>', lambda m: '<p><b>小結：</b>' + re.sub(r'</?p>', '', m.group(1)) + '</p>', h, flags=re.S)
    h = re.sub(r'<strong>(.*?)</strong>', r'<b>\1</b>', h, flags=re.S)
    h = re.sub(r'<b class="[^"]*">(.*?)</b>', r'<b>\1</b>', h, flags=re.S)
    h = re.sub(r'<em>(.*?)</em>', r'<i>\1</i>', h, flags=re.S)
    h = re.sub(r'</?(span|div|details|summary|section|article|header|small|mark|u)\b[^>]*>', '', h)
    def im(m):
        t = m.group(0)
        src = re.search(r'src="([^"]+)"', t).group(1)
        al = re.search(r'alt="([^"]*)"', t)
        return '<img src="%s" alt="%s">' % (src, al.group(1) if al else '圖')
    h = re.sub(r'<img[^>]*>', im, h)
    h = re.sub(r'<(p|ul|ol|li|table|tr|td|th|b|i|sub|sup)\s+[^>]*>', r'<\1>', h)
    h = re.sub(r'<p>\s*</p>', '', h)
    return h.strip()

def exam(d):
    m = re.search(r'(\d{2,3})\s*(指考|學測|分科)', d['tag'] + d['qn'])
    return (m.group(1) + m.group(2)) if m else None

out = []
for k, node in MAP.items():
    d = byk[k]
    qt = d['qtext']
    # 題幹與選項
    paras = re.findall(r'<p>(.*?)</p>', qt, re.S)
    opts = None
    stem_parts = []
    for p in paras:
        plain = re.sub(r'<[^>]+>', '', p)
        if opts is None and re.search(r'\(A\)', plain) and re.search(r'\(B\)', plain) and re.search(r'\(C\)', plain) and not re.search(r'\(A\)\s*\(B\)', plain.replace('　', '')):
            head, *rest = re.split(r'\(A\)', p, maxsplit=1)
            body = '(A)' + rest[0]
            parts = re.split(r'\s*\([A-E]\)\s*', body)[1:]
            parts = [re.sub(r'[　\s]+$', '', x).rstrip('。').strip() for x in parts]
            if len(parts) >= 3:
                opts = parts
                if re.sub(r'<[^>]+>', '', head).strip(): stem_parts.append('<p>' + head + '</p>')
                continue
        stem_parts.append('<p>' + p + '</p>')
    stem = ''.join(stem_parts)
    if d['qimgs']:
        stem += ''.join('<img src="%s" alt="題目附圖">' % s for s in d['qimgs'])
    stem = clean(stem)
    ansraw = re.sub(r'\s', '', d['ans']).lstrip('答')
    letters = re.sub(r'[、，,。]', '', ansraw)
    if re.fullmatch(r'[A-E]+', letters):
        ans = letters; typ = 'multi' if len(letters) > 1 else 'single'
    else:
        ans = re.sub(r'^答\s*', '', re.sub(r'<[^>]+>', '', d['ans']).strip()); typ = 'free'; opts = None
    ex = clean(d['exp'])
    ex = re.sub(r'^<b>解</b>', '', ex)
    ex = ex.replace('<b>解</b>', '', 1)
    ex_year = exam(d)
    lv = 3 if (ex_year or typ == 'multi' or d['qimgs'] or k in ('u4-6 check-5','u4-6 check-11','u4-6 check-13','u4-6 check-1','u4-6 check-33')) else 2
    q = dict(node=node, lv=lv, src=ex_year or '講義', type=typ, stem=stem, ans=ans, sol=ex, tags=['真題' if ex_year else '講義'], _k=k)
    if k == 'u4-6 check-34': opts = ['5<sup>4</sup>','4<sup>5</sup>','3<sup>4</sup>','3<sup>5</sup>','5<sup>3</sup>']
    if opts: q['opts'] = opts
    out.append(q)
json.dump(out, open(C + 'lecture_q.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(len(out), 'imgs', len(copied))
