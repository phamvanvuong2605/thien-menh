"""Đổi các mô hình .bnet của PyBoolNet chưa có trong Cell Collective sang dạng .cnet. python3 -I doi-bnet.py <kho pyboolnet/repository> <thư mục ra>"""
import re,sys,os,itertools
# Bỏ calzone_cellfate và irons_yeast: trùng "Death Receptor Signaling" và "Budding Yeast Cell Cycle 2009".
MOI=['krumsiek_myeloid','remy_tumorigenesis','selvaggio_emt','jaoude_thdiff','xiao_wnt5a','tournier_apoptosis','arellano_rootstem','davidich_yeast']
K,R=sys.argv[1:3];os.makedirs(R,exist_ok=True)
def doc(t):
    q=re.findall(r'[A-Za-z_][\w\.]*|[01]|[()!&|]',t);i=0
    def hoac():
        nonlocal i;a=[va()]
        while i<len(q) and q[i]=='|':i+=1;a.append(va())
        return lambda e:any(f(e) for f in a)
    def va():
        nonlocal i;a=[don()]
        while i<len(q) and q[i]=='&':i+=1;a.append(don())
        return lambda e:all(f(e) for f in a)
    def don():
        nonlocal i;x=q[i];i+=1
        if x=='!':f=don();return lambda e:not f(e)
        if x=='(':f=hoac();assert q[i]==')';i+=1;return f
        if x in '01':return lambda e:x=='1'
        return lambda e:e[x]
    f=hoac();assert i==len(q),(t,q[i:]);return f,list(dict.fromkeys(x for x in q if re.match('[A-Za-z_]',x)))
for m in MOI:
    d={}
    for l in open(f'{K}/{m}/{m}.bnet'):
        l=l.split('#')[0].strip()
        if not l or l.startswith('targets'):continue
        a,b=l.split(',',1);d[a.strip()]=doc(b.strip())
    ten=list(dict.fromkeys(list(d)+[v for _,vs in d.values() for v in vs]));so={t:i+1 for i,t in enumerate(ten)};o=[f'.v {len(ten)}','']
    for t in ten:
        f,vs=d.get(t,(None,[t]))
        if f is None:f=lambda e,t=t:e[t]
        assert len(vs)<=16,(m,t,len(vs))
        o.append(' '.join(map(str,['.n',so[t],len(vs),*[so[v] for v in vs]])))
        if vs:o+=[''.join('01'[x] for x in b)+' '+str(int(f(dict(zip(vs,b))))) for b in itertools.product((0,1),repeat=len(vs))]
        o.append('')
    open(f'{R}/{m}.txt','w').write('\n'.join(o));print(m,len(ten))
