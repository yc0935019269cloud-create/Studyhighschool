import re,html,json
def parse(page):
    s=open('E:/家教備課/男生/總/Studyhighschool/biology/'+page+'.html',encoding='utf8').read()
    out=[]
    for m in re.finditer(r'<article class="q[^>]*id="([^"]+)">(.*?)</article>',s,re.S):
        a=m.group(2)
        qn=re.search(r'<span class="qn">(.*?)</span>',a,re.S).group(1)
        tag=re.search(r'<span class="qtag">(.*?)</span>',a,re.S).group(1)
        qt=re.search(r'<div class="qtext">(.*?)</div>(?=<div class="qimgs"|<details)',a,re.S)
        qi=re.search(r'<div class="qimgs">(.*?)</div>',a,re.S)
        ans=re.search(r'<div class="ans">(.*?)</div>',a,re.S)
        ex=re.search(r'<div class="exp">(.*)</div>\s*</details>',a,re.S)
        out.append(dict(page=page,id=m.group(1),qn=qn,tag=tag,qtext=qt.group(1) if qt else '',qimgs=re.findall(r'src="([^"]+)"',qi.group(1)) if qi else [],ans=re.sub(r'<[^>]+>','',ans.group(1)) if ans else '',exp=ex.group(1) if ex else ''))
    return out
allq=[]
for p in ['u4-1','u4-2','u4-3','u4-4','u4-5','u4-6','u4-考']: allq+=parse(p)
json.dump(allq,open('E:/家教備課/男生/總/Studyhighschool/_src/review/cache/bio4/lecture.json','w',encoding='utf8'),ensure_ascii=False)
w=open('E:/家教備課/男生/總/Studyhighschool/_src/review/cache/bio4/lec.txt','w',encoding='utf8')
for i,q in enumerate(allq):
    t=html.unescape(re.sub(r'<[^>]+>','',q['qtext']))
    w.write('%d|%s %s|%s|img%d|ans:%s|%s\n'%(i,q['page'],q['id'],q['tag'],len(q['qimgs']),q['ans'][:12],t[:260]))
print(len(allq))
