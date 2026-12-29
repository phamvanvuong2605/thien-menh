# Xáo bài cho giám khảo mù: python3 tron.py g3|g7 <thư mục> <hạt giống>
import json,random,os,sys
lenh,S,hat=sys.argv[1],sys.argv[2]+'/',int(sys.argv[3]);R=random.Random(hat);doc=lambda f:json.load(open(S+f))
if lenh=='g3':goc={x['id']:x for x in doc('khat-vong.json')};nh={'kien-menh':'kien-menh.json','cau-truc':'cau-truc.json','chat':'chat.json'};pre='gk'
else:
    q={x['id']:x for x in doc('quay-lai.json')};goc={x['id']:{**x,'su_that_sau_do':q[x['id']]['su_that'],'nhan_khi_quay_lai':q[x['id']]['nhan']} for x in doc('khat-vong.json')};nh={'so':'so-kien-menh.json','chat':'chat-2.json'};pre='g7-'
nhanh={a:{x['id']:x['tra_loi'] for x in doc(f)} for a,f in nh.items()};khoa={}
for a,v in nhanh.items():print(a,len(v),'bài, trung bình',sum(len(t.split()) for t in v.values())//len(v),'từ')
for g in(1,2,3):
    os.makedirs(S+pre+str(g),exist_ok=True);ra=[];khoa[g]={}
    for i in goc:
        o=list(nhanh);R.shuffle(o);khoa[g][i]=dict(zip('ABC',o));ra.append({**goc[i],**{c:nhanh[a][i] for c,a in zip('ABC',o)}})
    R.shuffle(ra);json.dump(ra,open(f'{S}{pre}{g}/bai.json','w'),ensure_ascii=False,indent=1)
json.dump(khoa,open(S+('khoa.json' if lenh=='g3' else 'g7-khoa.json'),'w'))
