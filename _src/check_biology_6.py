from pathlib import Path
import os,threading,http.server,json,re
from urllib.parse import urlsplit,unquote
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from PIL import Image
os.chdir(Path(__file__).resolve().parents[1])
files=['index.html','biology/index.html','mindmap/index.html']+[f'biology/u6-{i}.html' for i in range(1,12)]+['biology/u6題.html','mindmap/bio6.html']
cache={}
def soup(f):
 if f not in cache:cache[f]=BeautifulSoup(Path(f).read_text(encoding='utf8'),'html.parser')
 return cache[f]
def check(f,link):
 u=urlsplit(link)
 assert link and link!='#',(f,link)
 if u.scheme:return
 dest=os.path.normpath(os.path.join(os.path.dirname(f),unquote(u.path))).replace(chr(92),'/') if u.path else f
 assert Path(dest).is_file(),(f,link)
 if u.fragment and not u.fragment.startswith('book='):assert soup(dest).find(id=unquote(u.fragment)),(f,link)
links=0
for f in files:
 s=soup(f);ids=[a['id'] for a in s.select('[id]')]
 assert len(ids)==len(set(ids)),f
 for a in s.select('[href],[src]'):
  check(f,a.get('href',a.get('src')));links+=1
for p in Path('biology/img/bio6').glob('*.webp'):
 with Image.open(p) as im:im.load();assert not im.getexif()
assert sum(len(soup(f).select('article.q')) for f in files[3:14])==78
assert len(soup(files[14]).select('article.q'))==74
orig=set()
for f,total in zip(files[3:14],[5,5,6,3,4,5,5,4,1,14,26]):
 s=soup(f)
 assert [q['id'] for q in s.select('article.q')]==['check-'+str(i+1) for i in range(total)]
 assert all(q.select_one('.sol .exp').text.strip() and q.select_one('.qtext a') for q in s.select('article.q'))
 orig.update(img['src'] for img in s.select('.source-originals img'))
assert orig=={f'img/bio6/p{i}.webp' for i in range(1,59)}
assert len(soup('index.html').select('a[href^="biology/u6"]'))==12
assert len(soup('biology/index.html').select('main a[href^="u6"]'))==12
assert soup('mindmap/index.html').select_one('a[href="bio6.html"]')
assert len(soup(files[14]).select('section.study'))==37
print('靜態',links,flush=True)
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='msedge',headless=True,args=['--mute-audio','--disable-audio-output'])
 for width in (1280,390):
  errors=[];svg=0;qs=0
  p=browser.new_page(viewport={'width':width,'height':850})
  p.add_init_script("""speechSynthesis.speak=()=>{};window.AudioContext=window.webkitAudioContext=class extends AudioContext{constructor(...a){super(...a);this.suspend()}resume(){return Promise.resolve()}};HTMLMediaElement.prototype.play=()=>Promise.resolve()""")
  p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  p.on('response',lambda r:errors.append((r.url,r.status)) if r.status>=400 else None)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(4500)
  def layout():
   dims=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.clientWidth]')
   assert dims[0]<=dims[1],(width,f,dims)
  for f in files:
   p.goto(base+f);layout()
   if 'BIO6_SHOTS' in os.environ and f in [files[3],files[14],files[-1]]:
    p.screenshot(path=os.environ['BIO6_SHOTS']+str(width)+'-'+str(files.index(f))+'.jpg')
   if f.startswith('biology/u6'):
    n=p.locator('article.q').count();qs+=n
    p.locator('.sol summary').first.click();assert p.locator('.sol[open]').count()==1
    p.locator('.sol summary').first.click();assert p.locator('.sol[open]').count()==0
    p.click('#openAll');assert p.locator('.sol[open]').count()==n
    p.evaluate("document.querySelectorAll('details').forEach(x=>x.open=true)")
    p.evaluate("Promise.all([...document.querySelectorAll('main img')].map(i=>{i.loading='eager';return i.decode()}))")
    layout()
    assert p.evaluate("""[...document.querySelectorAll('svg.diagram text')].every(t=>{let b=t.getBBox(),v=t.ownerSVGElement.viewBox.baseVal;return b.x>=0&&b.y>=0&&b.x+b.width<=v.width&&b.y+b.height<=v.height})"""),f
    svg+=p.locator('.diagram').count()
    p.click('#closeAll');assert not p.locator('.sol[open]').count()
    assert p.locator('article.q').evaluate_all('''cards=>cards.every(c=>{let d=c.querySelector("details.sol"),s=d.querySelector("summary");s.click();let ok=d.open;s.click();return ok&&!d.open})''')
    p.locator('.mark').first.click();p.reload();assert p.locator('.marked').count()==1
    p.click('#onlyMarked');assert p.locator('.q:visible').count()==1
    p.click('#onlyMarked');p.locator('.mark').first.click()
    if width==390:
     p.click('#menu');p.wait_for_function("document.querySelector('#side').getBoundingClientRect().x>=-1");assert p.locator('#side').bounding_box()['x']>=-1
     p.click('#menu')
   elif f=='mindmap/bio6.html':
    p.click('[data-act=open]');p.wait_for_timeout(400)
    assert p.locator('.nd').count()==49
    def visible():return p.evaluate("[...document.querySelectorAll('.nd')].filter(x=>+getComputedStyle(x).opacity>.5).length")
    assert visible()==49,visible()
    for i in range(49):
     p.locator('.nd').nth(i).evaluate('e=>e.click()')
     targets=p.locator('#note.on a:not([data-tg])').evaluate_all("as=>as.map(a=>a.getAttribute('href'))")
     assert len(targets)==2
     for a in targets:check(f,a)
     assert targets[0].split('#')[1]==targets[1].split('#')[1]
     assert all(soup(os.path.normpath(os.path.join('mindmap',a.split('#')[0]))).find(id=a.split('#')[1]).text.strip() for a in targets)
     p.click('#note .x')
    p.click('[data-act=close]');p.wait_for_timeout(450);assert visible()==12,visible()
    p.locator('.nd.d1 .tg').first.click();p.wait_for_timeout(400);assert visible()==16
    for n in range(1,38):
     p.goto(base+f+f'?focus={n}')
     assert p.locator('#note.on a[href*="u6題"]').get_attribute('href')==f'../biology/u6題.html#s{n}'
    p.goto(base+f+'?focus=37');assert p.locator('#note.on h2').inner_text()=='讀根長與基因表現'
    layout()
   else:
    p.evaluate("document.querySelectorAll('details').forEach(x=>x.open=true)");layout()
   assert not errors,(f,errors)
  print(width,qs,svg,'節點 49，回鏈 98，錯誤',errors,flush=True)
  p.close()
 browser.close()
server.shutdown()
