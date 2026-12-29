# Cộng điểm G3: python3 cong.py <thư mục có gk*/cham.json> <khoa.json>
import json,sys,os,collections as C
D,K=sys.argv[1],json.load(open(sys.argv[2]));best=C.Counter();worst=C.Counter();d=C.defaultdict(lambda:C.defaultdict(list));cap=C.Counter();n=0
for g in K:
    f=f'{D}/gk{g}/cham.json'
    if not os.path.exists(f):continue
    for r in json.load(open(f)):
        k=K[g][r['id']];n+=1;best[k[r['tot_nhat']]]+=1;worst[k[r['te_nhat']]]+=1
        for c,s in r['diem'].items():
            for t,v in s.items():d[k[c]][t].append(v)
        print(g,r['id'],'nhất',k[r['tot_nhat']],'| tệ',k[r['te_nhat']],'|',r['vi_sao'])
print('lượt',n,'nhất',dict(best),'tệ nhất',dict(worst))
for a in d:print(a.ljust(10),{t:round(sum(v)/len(v),2) for t,v in d[a].items()})
