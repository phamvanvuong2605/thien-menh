# Cộng điểm G7: python3 cong-g7.py <thư mục v3>
import json,sys,collections as C
S=sys.argv[1]+'/';K=json.load(open(S+'g7-khoa.json'));Q={x['id']:x for x in json.load(open(S+'dap-an.json'))}
best=C.Counter();dung=C.Counter();d=C.defaultdict(lambda:C.defaultdict(list));ma=C.defaultdict(list)
import os
n=0
for g in K:
    if not os.path.exists(f'{S}g7-cham-gk{g}.json'):continue
    n+=len(Q)
    for r in json.load(open(f'{S}g7-cham-gk{g}.json')):
        k=K[g][r['id']];best[k[r['tot_nhat']]]+=1;q=Q[r['id']]
        for c in 'AB':
            a=k[c];ok=r['doi'][c] in [q['can_doi'],*q['chap_nhan']];dung[a]+=ok;ma[r['id'],a].append(r['doi'][c])
            for t,v in r['diem'][c].items():d[a][t].append(v)
for i,q in Q.items():print(i,'đáp án',q['can_doi'],q['chap_nhan'],'| sổ:',ma[i,'so'],'| trò chuyện:',ma[i,'chat'])
print('được chọn',dict(best),f'/{n} · nhận đúng điều cần đổi',dict(dung),f'/{n}')
for a in d:print(a.ljust(5),{t:round(sum(v)/len(v),2) for t,v in d[a].items()})
