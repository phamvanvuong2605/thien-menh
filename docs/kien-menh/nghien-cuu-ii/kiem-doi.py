import re,glob,json,urllib.request,urllib.parse,concurrent.futures as f
D={}
for p in sorted(glob.glob('*.md')+glob.glob('*-nguon.json')):
    for m in re.finditer(r'10\.\d{4,9}/[^\s\]"\'<>,;|]+',open(p).read()):
        d=m.group(0)
        while d.endswith(('.',')')) and not (d.endswith(')') and d.count('(')>=d.count(')')): d=d[:-1]
        D.setdefault(urllib.parse.unquote(d).lower(),set()).add(p)
def q(d):
    for u in ('https://api.crossref.org/works/','https://api.openalex.org/works/doi:'):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(u+urllib.parse.quote(d),headers={'User-Agent':'doi-check'}),timeout=20))
            r=r.get('message',r); t=r.get('title'); t=t[0] if isinstance(t,list) and t else t
            y=(r.get('issued',{}).get('date-parts') or [[None]])[0][0] if 'issued' in r else r.get('publication_year')
            return d,y,t
        except Exception as e: err=str(e)
    return d,None,'LỖI '+err
with f.ThreadPoolExecutor(6) as ex: R=list(ex.map(q,sorted(D)))
json.dump([[*r,sorted(D[r[0]])] for r in R],open('doi-kiem.json','w'),ensure_ascii=False,indent=0)
bad=[r for r in R if r[1] is None]
print(len(R),'DOI, không xác minh được',len(bad))
for r in bad:print(r,D[r[0]])
