# Đối chiếu tác giả đầu và năm khai trong *-nguon.json với sổ đăng ký DOI. Chạy: python3 kiem-tac-gia.py
import json,re,glob,unicodedata,urllib.request,urllib.parse,concurrent.futures as F
bo=lambda t:unicodedata.normalize('NFD',t or '').encode('ascii','ignore').decode().lower()
def lay(d):
    for u in ('https://api.crossref.org/works/','https://api.openalex.org/works/doi:'):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(u+urllib.parse.quote(d),headers={'User-Agent':'doi-check'}),timeout=20));r=r.get('message',r)
            if 'authorships' in r:return ' '.join(a['author']['display_name'] for a in r['authorships']),{r.get('publication_year')}
            return ' '.join((a.get('family') or a.get('name') or '') for a in r.get('author',[])),{(r.get(k,{}).get('date-parts') or [[None]])[0][0] for k in ('issued','published-print','published-online','created')}
        except Exception:pass
    return '',set()
E=[]
for f in sorted(glob.glob('?-nguon.json')):
    for e in json.load(open(f)):
        d=(e.get('doi') or '').lower().replace('https://doi.org/','')
        if d:E.append((f[0],d,e['cite']))
with F.ThreadPoolExecutor(6) as x:R=dict(zip({d for _,d,_ in E},x.map(lay,{d for _,d,_ in E})))
lech=[]
for f,d,c in E:
    ten,nam=R[d];ho=bo(re.split(r'[\s,&]',c.strip())[0]);y=re.search(r'(19|20)\d\d',c)
    if ho not in bo(ten) or (y and nam and min(abs(int(y.group(0))-n) for n in nam if n)>1):lech.append((f,d,c,ten[:60],sorted(n for n in nam if n)))
print(len(E),'mục có DOI;',len(lech),'mục lệch tác giả hoặc năm')
for l in lech:print(l)
