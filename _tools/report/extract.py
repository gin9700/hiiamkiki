import json,re,sys
from bs4 import BeautifulSoup,NavigableString,Comment
import os
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
posts=re.findall(r'<loc>https://hiiamkiki.com(/[^<]*)</loc>',open(R+'post-sitemap.xml').read())
pages=re.findall(r'<loc>https://hiiamkiki.com(/[^<]*)</loc>',open(R+'page-sitemap.xml').read())
order=[]
for h in re.findall(r'href="(/[a-z0-9-]*/)"',open(R+'blog/index.html').read()):
  if h in posts and h not in order: order.append(h)
order+= [p for p in posts if p not in order]
BLOCK={'p','h1','h2','h3','h4','h5','li','figcaption','dt','dd','tr','summary','caption','blockquote','pre'}
SKIPCLS={'oh','kk-top','lb','toc-m','rail','crumb','qh-crumb','oh-sbox','sr-only'}
def ws(t): return re.sub(r'\s+',' ',t).strip()
def txt(el):
  if el.name=='tr':
    cells=[ws(c.get_text(' ')) for c in el.find_all(['td','th'],recursive=False)]
    return ' ｜ '.join(c for c in cells if c)
  for br in el.find_all('br'): br.replace_with(' ')
  if any(getattr(c,'name',None) and c.get('class') for c in el.children):
    parts=[]
    for c in el.children:
      if isinstance(c,Comment): continue
      if getattr(c,'name',None) in ('script','style','svg','button','img'): continue
      t=ws(str(c)) if isinstance(c,NavigableString) else txt(c) if c.name in BLOCK or c.name=='tr' else ws(c.get_text(''))
      if t: parts.append(t)
    return ws(' '.join(parts))
  return ws(el.get_text(''))
def kind(el):
  n=el.name
  if n in('h1','h2','h3','h4','h5'): return n
  if n=='li': return 'li'
  if n=='tr': return 'tr'
  return 'p'
def walk(el,out,buf):
  for c in el.children:
    if isinstance(c,Comment): continue
    if isinstance(c,NavigableString):
      t=ws(str(c))
      if t: buf.append(t)
      continue
    if c.name in('script','style','svg','noscript','button','form','input','select','template','iframe','link','img','picture','video'): continue
    cls=set(c.get('class') or [])
    if cls & SKIPCLS or c.get('aria-hidden')=='true' and not c.get_text(strip=True)=='' and c.name not in BLOCK and False: continue
    if cls & SKIPCLS: continue
    if c.name in BLOCK:
      flush(out,buf)
      # nested lists inside li: take own text then recurse into sublists
      if c.name=='li' and c.find(['ul','ol']):
        own=[ws(x) for x in c.find_all(string=True,recursive=False)]
        for x in c.children:
          if getattr(x,'name',None) not in ('ul','ol',None) and x.name not in('script','style','svg'): own.append(txt(x))
        t=ws(' '.join(o for o in own if o))
        if t: out.append(['li',t])
        for sub in c.find_all(['ul','ol'],recursive=False): walk(sub,out,[])
        continue
      t=txt(c)
      if t: out.append([kind(c),t])
      continue
    if c.name in('div','section','article','main','ul','ol','dl','table','tbody','thead','figure','header','footer','aside','nav','details','a','label') :
      if c.name=='a' and not c.find(BLOCK|{'div','span','b','strong','small','i','em'}):
        t=txt(c)
        if t: buf.append(t)
        continue
      flush(out,buf); walk(c,out,[]); 
      continue
    # inline elements
    if c.find(BLOCK|{'div'}):
      flush(out,buf); walk(c,out,[]); continue
    t=txt(c)
    if t: buf.append(t)
  flush(out,buf)
def flush(out,buf):
  if buf:
    t=ws(' '.join(buf)); buf.clear()
    if t: out.append(['p',t])
def page(slug):
  s=BeautifulSoup(open(R+slug.strip('/')+('/index.html' if slug!='/' else 'index.html')).read(),'lxml')
  title=ws(s.title.get_text()) if s.title else slug
  body=s.body
  for f in body.find_all('footer',class_='nv-sfoot'): f.decompose()
  for f in body.find_all('footer',recursive=False): f.decompose()
  out=[]; walk(body,out,[])
  # dedupe consecutive identical
  res=[]
  for b in out:
    if res and res[-1]==b: continue
    res.append(b)
  h1=next((b[1] for b in res if b[0]=='h1'),None)
  return {'slug':slug,'title':title,'h1':h1,'url':'https://hiiamkiki.com'+slug,'blocks':res}
MASK=[('謝雯菁','ooo'),('0936-289-643','oooo-ooo-ooo'),('0936289643','oooooooooo'),('gin9700','ooooooo'),
 ('9790@entrust.com.tw','oooo@entrust.com.tw'),('FT09790','FTooooo'),('No. 9790','No. oooo'),('Hsieh','ooooo'),
 ('分機 3733','分機 oooo'),('轉 3733','轉 oooo')]
URL=re.compile(r'(https?://\S+|www\.\S+|hiiamkiki\.com\S*|hiiamkiki|/aboutkiki/?)',re.I)
def mask(t):
  if t is None: return t
  for a,b in MASK: t=t.replace(a,b)
  parts=URL.split(t)
  return ''.join(p if i%2 else re.sub(r'kiki',lambda x:'o'*len(x.group()),p,flags=re.I) for i,p in enumerate(parts))
if __name__=='__main__':
  out=[]
  for slug in sys.argv[2:]:
    p=page(slug)
    for k in ('title','h1'): p[k]=mask(p[k])
    p['blocks']=[[k,mask(t)] for k,t in p['blocks']]
    out.append(p)
  json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False)
  print('extracted',len(out))
