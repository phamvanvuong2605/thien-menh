#!/usr/bin/env python3
"""Rút bộ xương, lưới tay chân và các clip chuyển động cần dùng từ thư viện CC0 của Quaternius
(Universal Animation Library 1 và 2, đã lưu ở nhánh origin/exp/gr3e-character) thành một tệp gọn.

  python3 tools/bake-nguoi.py <thư mục chứa UAL1_Standard.glb, UAL2_Standard.glb> assets/nguoi.js

Định dạng (base64 trong nguoi.js): u32 độ dài JSON · JSON đầu tệp · dữ liệu nhị phân (mốc trong JSON, căn 4 byte).
"""
import json,struct,sys,os
import numpy as np
SRC,OUT=sys.argv[1],sys.argv[2]
def load(f):
    b=open(os.path.join(SRC,f),'rb').read();n=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+n]),b[20+n+8:]
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,b,i):
    a=j['accessors'][i];bv=j['bufferViews'][a['bufferView']];o=bv.get('byteOffset',0)+a.get('byteOffset',0);c=NC[a['type']];dt=np.dtype(CT[a['componentType']])
    st=bv.get('byteStride',0)
    if st and st!=c*dt.itemsize:return np.stack([np.frombuffer(b,dt,c,o+st*k) for k in range(a['count'])])
    return np.frombuffer(b,dt,a['count']*c,o).reshape(a['count'],c)
def qmul(a,b):
    ax,ay,az,aw=np.moveaxis(a,-1,0);bx,by,bz,bw=np.moveaxis(b,-1,0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
def qmat(q):
    x,y,z,w=q/np.linalg.norm(q)
    return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def trs(t,q):
    m=np.eye(4);m[:3,:3]=qmat(np.array(q,float));m[:3,3]=t;return m

BONES=['pelvis','spine_01','spine_02','spine_03','neck_01','Head','clavicle_l','upperarm_l','lowerarm_l','hand_l','clavicle_r','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r']
PAR={'pelvis':None,'spine_01':'pelvis','spine_02':'spine_01','spine_03':'spine_02','neck_01':'spine_03','Head':'neck_01'}
for s in 'lr':PAR.update({f'clavicle_{s}':'spine_03',f'upperarm_{s}':f'clavicle_{s}',f'lowerarm_{s}':f'upperarm_{s}',f'hand_{s}':f'lowerarm_{s}',f'thigh_{s}':'pelvis',f'calf_{s}':f'thigh_{s}',f'foot_{s}':f'calf_{s}',f'ball_{s}':f'foot_{s}'})
CLIPS={'UAL1_Standard.glb':'Idle_Loop Walk_Loop Walk_Formal_Loop Jog_Fwd_Loop Sprint_Loop Jump_Start Jump_Loop Jump_Land Roll Crouch_Fwd_Loop Crouch_Idle_Loop Push_Loop Hit_Chest Hit_Head Death01 Sword_Idle Sword_Attack Sitting_Enter Sitting_Exit Sitting_Idle_Loop Sitting_Talking_Loop Spell_Simple_Enter Spell_Simple_Idle_Loop Spell_Simple_Shoot Spell_Simple_Exit Swim_Fwd_Loop Swim_Idle_Loop Interact PickUp_Table Idle_Talking_Loop Fixing_Kneeling'.split(),
 'UAL2_Standard.glb':'ClimbUp_1m Hit_Knockback Idle_FoldArms_Loop Idle_Lantern_Loop Idle_No_Loop LayToIdle NinjaJump_Start NinjaJump_Idle_Loop NinjaJump_Land Slide_Start Slide_Loop Slide_Exit Sword_Block Sword_Dash Sword_Heavy_Combo Sword_Regular_A Sword_Regular_A_Rec Sword_Regular_B Sword_Regular_B_Rec Sword_Regular_C Sword_Regular_Combo Shield_Dash Shield_OneShot OverhandThrow Farm_Watering Yes Idle_Shield_Loop Idle_Shield_Break Idle_Rail_Loop'.split()}
blob=bytearray();head={'bones':[],'clips':{},'fps':30}
def put(a):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(a.tobytes());return o
j,b=load('UAL1_Standard.glb');nodes=j['nodes'];byname={n['name']:i for i,n in enumerate(nodes)};parent={}
for i,n in enumerate(nodes):
    for c in n.get('children',[]):parent[c]=i
rootq=np.array(nodes[byname['root']]['rotation'],float)      # quay hệ Z-lên của tệp gốc sang Y-lên
def world(pose):
    W={}
    def w(i):
        if i in W:return W[i]
        n=nodes[i];q=pose.get(n['name'],(None,None))
        t=q[0] if q[0] is not None else n.get('translation',[0,0,0]);r=q[1] if q[1] is not None else n.get('rotation',[0,0,0,1])
        m=trs(t,r);W[i]=(w(parent[i])@m) if i in parent else m;return W[i]
    for i in range(len(nodes)):w(i)
    return W
rest=world({})
for name in BONES:
    n=nodes[byname[name]];t=np.array(n['translation'],float);q=np.array(n['rotation'],float)
    if name=='pelvis':t=qmat(rootq)@t;q=qmul(rootq,q)
    head['bones'].append({'n':name,'p':BONES.index(PAR[name]) if PAR[name] else -1,'t':np.round(t,5).tolist(),'q':np.round(q,5).tolist()})
def tracks(jj,bb,name):
    a=next(a for a in jj['animations'] if a['name']==name);out={};T=0
    for c in a['channels']:
        nm=jj['nodes'][c['target']['node']]['name'];s=a['samplers'][c['sampler']]
        out[(nm,c['target']['path'])]=(acc(jj,bb,s['input'])[:,0].astype(float),acc(jj,bb,s['output']).astype(float));T=max(T,out[(nm,c['target']['path'])][0][-1])
    return out,T
def sample(tr,ts,quat):
    t,v=tr;k=np.clip(np.searchsorted(t,ts,'right')-1,0,max(0,len(t)-2));
    if len(t)<2:return np.repeat(v[:1],len(ts),0)
    f=np.clip((ts-t[k])/np.maximum(1e-6,t[k+1]-t[k]),0,1)[:,None];a,c=v[k],v[k+1]
    if quat:c=np.where((a*c).sum(-1,keepdims=True)<0,-c,c)
    r=a+(c-a)*f
    return r/np.linalg.norm(r,axis=-1,keepdims=True) if quat else r
total=0
for f,names in CLIPS.items():
    jj,bb=load(f)
    for name in names:
        tr,T=tracks(jj,bb,name);n=int(round(T*30))+1;ts=np.arange(n)/30
        Q=np.zeros((n,len(BONES),4))
        for bi,bn in enumerate(BONES):
            q=sample(tr[(bn,'rotation')],ts,True) if (bn,'rotation') in tr else np.repeat(np.array(jj['nodes'][byname[bn]]['rotation'],float)[None],n,0)
            if bn=='pelvis':q=qmul(np.repeat(rootq[None],n,0),q)
            for k in range(1,n):
                if (q[k]*q[k-1]).sum()<0:q[k]=-q[k]
            Q[:,bi]=q
        P=sample(tr[('pelvis','translation')],ts,False)@qmat(rootq).T
        head['clips'][name]={'n':n,'q':put(np.round(Q*32767).astype('<i2')),'p':put(P.astype('<f4'))};total+=n
# Lưới tay (nắm kiếm bên phải, buông bên trái) và chân: ngón tay đúc cứng theo tư thế rồi gắn vào bàn tay.
grip,_=tracks(*load('UAL1_Standard.glb'),'Sword_Idle');pose={}
for (nm,path),v in grip.items():
    if any(s in nm for s in('index','middle','ring','pinky','thumb')) and path=='rotation':pose[nm]=(None,v[1][0])
gw=world(pose)
skin=j['skins'][0];ib=acc(j,b,skin['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1).astype(float);jn=[nodes[k]['name'] for k in skin['joints']]
def owner(nm):
    if nm in BONES:return nm
    if nm.startswith('ball_leaf'):return 'ball_'+nm[-1]
    if nm=='root':return 'pelvis'
    return 'hand_'+nm[-1]
restb={bn:rest[byname[bn]] for bn in BONES}
M=[]
for k,nm in enumerate(jn):
    o=owner(nm)
    # đưa đỉnh theo ngón đã gập về hệ thế giới, rồi về tư thế nghỉ của xương chủ (bàn tay không đổi hướng ở tư thế nghỉ)
    M.append(gw[byname[nm]]@ib[k] if o.startswith('hand') else rest[byname[nm]]@ib[k])
M=np.array(M);own=np.array([BONES.index(owner(nm)) for nm in jn])
VP,VN,VJ,VW,IX,MT=[],[],[],[],[],[];base=0
for mi,p in enumerate(j['meshes'][0]['primitives']):
    P=acc(j,b,p['attributes']['POSITION']).astype(float);N=acc(j,b,p['attributes']['NORMAL']).astype(float);J=acc(j,b,p['attributes']['JOINTS_0']).astype(int);W=acc(j,b,p['attributes']['WEIGHTS_0']).astype(float)
    if W.max()>1.5:W/=W.sum(1,keepdims=True)
    I=acc(j,b,p['indices'])[:,0].astype(int)
    S=(M[J]*W[:,:,None,None]).sum(1);P2=np.einsum('nij,nj->ni',S,np.c_[P,np.ones(len(P))])[:,:3];N2=np.einsum('nij,nj->ni',S[:,:3,:3],N);N2/=np.linalg.norm(N2,axis=1,keepdims=True)+1e-9
    VP.append(P2);VN.append(N2);VJ.append(own[J]);VW.append(W);MT.append(np.full(len(P),mi));IX.append(I+base);base+=len(P)
VP,VN,VJ,VW,IX,MT=[np.concatenate(x) for x in(VP,VN,VJ,VW,IX,MT)]
head['mesh']={'nv':len(VP),'ni':len(IX),'pos':put(VP.astype('<f4')),'nor':put(np.round(VN*127).astype('i1')) ,'j':put(VJ.astype('u1')),'w':put(np.round(VW*255).astype('u1')),'m':put(MT.astype('u1')),'i':put(IX.astype('<u2'))}
def lc(o,v):return np.linalg.inv(rest[byname[o]])@np.append(v,1)
def vt(n):return rest[byname[n]][:3,3]
head['nam']={}
for sd in 'lr':
    H='hand_'+sd;kn=np.mean([vt(f+'_01_'+sd) for f in('index','middle','ring','pinky')],0);ax=vt('index_01_'+sd)-vt('pinky_01_'+sd);ax/=np.linalg.norm(ax)
    c=kn*.80+vt(H)*.20+np.array([0,-.030,0]);R=np.linalg.inv(rest[byname[H]][:3,:3]);head['nam'][sd]={'p':np.round(lc(H,c)[:3],4).tolist(),'truc':np.round(R@ax,4).tolist(),'ngon':np.round(R@((vt('middle_02_'+sd)-vt('middle_01_'+sd))/np.linalg.norm(vt('middle_02_'+sd)-vt('middle_01_'+sd))),4).tolist()}
print({b:np.round(rest[byname[b]][:3,3],3).tolist() for b in BONES})
h=json.dumps(head,separators=(',',':')).encode();h+=b' '*(-len(h)%4)
import base64
data=struct.pack('<I',len(h))+h+bytes(blob)
open(OUT,'w').write('// Sinh bởi tools/bake-nguoi.py từ Universal Animation Library 1 và 2 của Quaternius (CC0 1.0).\nexport default "'+base64.b64encode(data).decode()+'";\n')
print('clip',len(head['clips']),'khung',total,'đỉnh',len(VP),'KB',os.path.getsize(OUT)//1024)
