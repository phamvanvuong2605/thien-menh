"""Gộp kết quả do.cpp theo họ mô hình, in trung vị và khoảng tin 95% (rút lại theo họ). python3 tong-hop.py <thư mục kết quả> <tệp ra>"""
import json,glob,os,re,random,sys,statistics as st
W,ra=sys.argv[1:3]
HO=[('ErbB',r'ErbB Network'),('T-LGL',r'T-LGL'),('Men nảy chồi',r'Budding Yeast'),('Tim',r'Cardiac'),('Chu kỳ tế bào thú',r'^Mammalian'),('Ruồi giấm',r'Drosophila'),('Tế bào T CD4',r'CD4'),('Thụ thể T',r'^T Cell Receptor|T-Cell Signaling'),('Biệt hóa T',r'T cell differentiation|Differentiation of T'),('Fanconi',r'FA BRCA|Fanconi'),('Bordetella',r'[Bb]ronchiseptica|Trichostrongylus')]
def ho(f):
    for a,b in HO:
        if re.search(b,f):return a
    return f
def tv(x):return st.median(x) if x else None
random.seed(1);out={}
for m in('dong','luot'):
    R={}
    for f in sorted(glob.glob(f'{W}/{m}-*.json')):
        t=open(f).read().strip()
        if not t:print('trống',f);continue
        R.setdefault(ho(os.path.basename(f)[len(m)+1:-5]),[]).append(json.loads(t))
    def do(g):
        hs=[]
        for h,xs in R.items():
            v=[g(x) for x in xs];v=[a for a in v if a is not None]
            if v:hs.append(st.mean(v))
        b=sorted(tv(random.choices(hs,k=len(hs))) for _ in range(2000)) if hs else [0]*2000
        return dict(tv=round(tv(hs),3),tb=round(st.mean(hs),3),ci=[round(b[50],3),round(b[1949],3)],ho=len(hs))
    k=lambda a,i=None:(lambda x:None if (x[a] if i is None else x[a][i])<0 else (x[a] if i is None else x[a][i]))
    o=dict(so_mo_hinh=sum(map(len,R.values())),so_ho=len(R))
    for a in('d1','dauCo','layDau','laySau','d2','noi','tot','bua','capMot','d4','cungLuc','d6','n1','n2','nBua','kKhong','kNhieu','kBua'):o[a]=do(k(a))
    o['noi/tot']=do(lambda x:x['noi']/x['tot'] if x['tot']>0 else None)
    o['bua/tot']=do(lambda x:x['bua']/x['tot'] if x['tot']>0 else None)
    for i,a in enumerate(('khong','bua','dungluat','luatsai','tran')):o['d5_'+a]=do(k('d5',i))
    for i,a in((1,'bua'),(2,'dungluat'),(3,'luatsai')):o['d5_'+a+'-khong']=do(lambda x:x['d5'][i]-x['d5'][0] if x['d5'][0]>=0 else None)
    o['d5_luatsai-bua']=do(lambda x:x['d5'][3]-x['d5'][1] if x['d5'][0]>=0 else None)
    o['n2-n1']=do(lambda x:x['n2']-x['n1'])
    for i,a in enumerate(('cuoi','ngay','ba_nhip','noi_nhieu')):o['k_'+a]=do(k('k',i))
    out[m]=o
json.dump(out,open(ra,'w'),ensure_ascii=False,indent=1)
for a in out['dong']:print(f"{a:20}",out['dong'][a],'|',out['luot'][a])
