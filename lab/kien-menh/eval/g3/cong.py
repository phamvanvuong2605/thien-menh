# Cộng điểm G3: python3 cong.py <thư mục vòng>
import json,sys,os,collections as C
D=sys.argv[1];K=json.load(open(D+'/khoa.json'));best=C.Counter();worst=C.Counter();d=C.defaultdict(lambda:C.defaultdict(list));cap=C.Counter();n=0
for g in K:
    f=next((x for x in(f'{D}/cham-gk{g}.json',f'{D}/gk{g}/cham.json') if os.path.exists(x)),'')
    if not os.path.exists(f):continue
    for r in json.load(open(f)):
        k=K[g][r['id']];n+=1;hang=lambda c:0 if c==r['tot_nhat'] else 2 if c==r['te_nhat'] else 1
        km=[c for c in k if k[c] in('kien-menh','so')][0]
        for c in k:
            if c!=km:cap[k[c],'thắng' if hang(km)<hang(c) else 'thua']+=1
        best[k[r['tot_nhat']]]+=1;worst[k[r['te_nhat']]]+=1
        for c,s in r['diem'].items():
            for t,v in s.items():d[k[c]][t].append(v)
        print(g,r['id'],'nhất',k[r['tot_nhat']],'| tệ',k[r['te_nhat']],'|',r['vi_sao'])
print('lượt',n,'nhất',dict(best),'tệ nhất',dict(worst))
for a in d:print(a.ljust(10),{t:round(sum(v)/len(v),2) for t,v in d[a].items()})
print('Kiến Mệnh đặt cạnh từng nhánh:',{' '.join(a):v for a,v in sorted(cap.items())})
