# Dựng tranh bằng Cycles. ve.py <tỉ lệ> <số mẫu> <tên> [mat=1 mật độ tóc] [khung x0,y0,x1,y1 theo điểm ảnh cuối] [nhin]
import sys,os,time;sys.path.insert(0,'.');import warnings;warnings.filterwarnings('ignore')
import numpy as np,bpy,math,mathutils as mu,nan as N,may as M,toc
from scipy.ndimage import map_coordinates as mc,gaussian_filter as gf
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree as KD
a=dict(q.split('=') for q in sys.argv[1:] if '=' in q);TI=float(a.get('ti',.5));MAU=int(a.get('mau',24));TEN=a.get('ten','ve');TOC=float(a.get('toc',.5));KH=[int(q) for q in a['khung'].split(',')] if 'khung' in a else None;NHIN=float(a.get('nhin',0));KHOI=a.get('khoi','khoi.npz')
t0=time.time();z=np.load(KHOI);d,o,v=z['d'],z['o'],float(z['v']);bd=np.load('bando.npz');cao,mau,nham=bd['cao'],bd['mau'].astype('f4'),bd['nham'].astype('f4');S=cao.shape[1]/M.W
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
D=np.concatenate([d[:,:0:-1,:],d],1);D=np.pad(D,1,constant_values=1.);V,F,_,_=marching_cubes(D,0,spacing=(v,)*3);V=V-v+np.array([o[0],o[1]-v*(d.shape[1]-1),o[2]])
def lay(P):q=P.copy();q[:,1]=np.abs(q[:,1]);return mc(d,((q-o)/v).T,order=1,mode='nearest')
n=np.stack([lay(V+np.eye(3)[k]*v)-lay(V-np.eye(3)[k]*v) for k in range(3)],1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
px,py,_=M.chieu(V);thap=gf(cao,.55*v*M.TL*S);hh=mc(thap,[py*S-.5,px*S-.5],order=1,mode='nearest')*np.clip(-(n@M.F)*4,0,1);V=V+n*hh[:,None]
def luoi(V,F,ten,uv=None):
    m=bpy.data.meshes.new(ten);m.vertices.add(len(V));m.vertices.foreach_set('co',np.asarray(V,'f4').ravel());m.loops.add(F.size);m.loops.foreach_set('vertex_index',F.astype('i4').ravel());m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,3));m.update();m.shade_smooth()
    if uv is not None:l=m.uv_layers.new(name='uv');l.data.foreach_set('uv',uv[F.ravel()].astype('f4').ravel())
    b=bpy.data.objects.new(ten,m);sc.collection.objects.link(b);return b
def anh(ten,A):
    h,w=A.shape[:2];im=bpy.data.images.new(ten,w,h,float_buffer=True,alpha=False);im.colorspace_settings.name='Non-Color';B=np.ones((h,w,4),'f4');B[...,:3]=A if A.ndim==3 else A[...,None];im.pixels.foreach_set(B[::-1].ravel());return im
def chat(ten):
    t=bpy.data.materials.new(ten);t.use_nodes=True;return t,t.node_tree,t.node_tree.nodes['Principled BSDF']
def noi(nt,x,y):nt.links.new(x,y)
def mauDinh(b,C,ten='mau'):
    at=b.data.color_attributes.new(ten,'FLOAT_COLOR','POINT');at.data.foreach_set('color',np.c_[C,np.ones(len(C))].astype('f4').ravel())
t,nt,p=chat('da');tx={}
for k,A in (('mau',mau),('nham',nham),('soi',(cao-thap)*8+.5)):
    q=nt.nodes.new('ShaderNodeTexImage');q.image=anh(k,A);q.interpolation='Linear';q.extension='EXTEND';tx[k]=q
noi(nt,tx['mau'].outputs[0],p.inputs['Base Color']);noi(nt,tx['nham'].outputs[0],p.inputs['Roughness'])
bm=nt.nodes.new('ShaderNodeBump');bm.inputs['Strength'].default_value=1;bm.inputs['Distance'].default_value=1/8;noi(nt,tx['soi'].outputs[0],bm.inputs['Height']);noi(nt,bm.outputs[0],p.inputs['Normal'])
gp=nt.nodes.new('ShaderNodeNewGeometry');sx=nt.nodes.new('ShaderNodeSeparateXYZ');mr=nt.nodes.new('ShaderNodeMapRange');mr.interpolation_type='SMOOTHSTEP';mr.inputs['From Min'].default_value=-4.5;mr.inputs['From Max'].default_value=-3.1;noi(nt,gp.outputs['Position'],sx.inputs[0]);noi(nt,sx.outputs[0],mr.inputs[0]);noi(nt,mr.outputs[0],p.inputs['Alpha'])
p.inputs['Subsurface Weight'].default_value=.10;p.inputs['Subsurface Radius'].default_value=(.10,.16,.14);p.inputs['Subsurface Scale'].default_value=.35;p.inputs['Coat Weight'].default_value=.22;p.inputs['Coat Roughness'].default_value=.28;p.inputs['Specular IOR Level'].default_value=.55
px,py,_=M.chieu(V);b=luoi(V,F,'dau',np.stack([px/M.W,1-py/M.H],1));b.data.materials.append(t);print('đầu',len(V),round(time.time()-t0,1))
# sừng
r2=np.random.default_rng(5)
g,ds=N.sung(.035);Vs,Fs=N.luoi(g,ds,False);ax=[];tt=[];nh=[]
for i,q in enumerate(N.SUNG):c=N.cong(q,160);ax.append(c);tt.append(np.linspace(0,1,160)*(1 if i==0 else .55)+(0 if i==0 else .42));nh.append(np.full(160,i))
ax=np.concatenate(ax);tt=np.concatenate(tt);nh=np.concatenate(nh);dd=np.linalg.norm(Vs[:,None,:]-ax[None,::4,:3],axis=2)-ax[None,::4,3] if len(Vs)*len(ax)/4<6e7 else None
i=dd.argmin(1)*4;C_=ax[i,:3];T=np.gradient(ax[:,:3],axis=0)[i];T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;e=Vs-C_;up=np.array([0,1,.2]);A=np.cross(T,up);A/=np.linalg.norm(A,axis=1,keepdims=True)+1e-9;B=np.cross(T,A);th=np.arctan2((e*A).sum(1),(e*B).sum(1));ts=tt[i]
ns=e-T*(e*T).sum(1,keepdims=True);ns/=np.linalg.norm(ns,axis=1,keepdims=True)+1e-9;kk=np.interp
ran=sum(aa*np.cos(th*f+ts*q+ph) for aa,f,q,ph in((.5,7,5,0),(.35,11,-9,1),(.25,17,14,2)));von=np.sin(ts*95+np.sin(th*2)*1.2)*np.clip(1-ts*2.2,0,1);ds_=ax[i,3]*(.055*ran+.05*von);Vs=Vs+ns*ds_[:,None]
tn=np.clip(ts+.05*ran+.03*r2.normal(0,1,len(ts)),0,1);Cs=np.stack([kk(tn,[0,.22,.55,.85,1],q) for q in([.022,.060,.20,.52,.80],[.034,.052,.135,.38,.66],[.038,.040,.070,.21,.42])],1);Cs*=(1+.45*np.clip(ran,-1,1)*.8)[:,None].clip(.35)
t,nt,p=chat('sung');q=nt.nodes.new('ShaderNodeVertexColor');q.layer_name='mau';noi(nt,q.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.42;p.inputs['Coat Weight'].default_value=.15
nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=9;nz.inputs['Detail'].default_value=6;bm=nt.nodes.new('ShaderNodeBump');bm.inputs['Strength'].default_value=.35;bm.inputs['Distance'].default_value=.05;noi(nt,nz.outputs[0],bm.inputs['Height']);noi(nt,bm.outputs[0],p.inputs['Normal'])
for s in(1,-1):b=luoi(Vs*[1,s,1],Fs[:,::s],'s',None);mauDinh(b,Cs);b.data.materials.append(t)
# răng
g,dr=N.rang(.022);Vr,Fr=N.luoi(g,dr,False);t,nt,p=chat('rang');Cr=np.stack([np.interp(np.abs(Vr[:,2]+.12),[0,.18,.55],q) for q in([.34,.62,.86],[.22,.52,.80],[.10,.33,.62])],1);q=nt.nodes.new('ShaderNodeVertexColor');q.layer_name='mau';noi(nt,q.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.22;p.inputs['Subsurface Weight'].default_value=.3;p.inputs['Subsurface Scale'].default_value=.1
for s in(1,-1):b=luoi(Vr*[1,s,1],Fr[:,::s],'r');mauDinh(b,Cr);b.data.materials.append(t)
# mắt
def mat(s):
    nu,nv=720,420;u=np.linspace(0,2*np.pi,nu,endpoint=False);w=np.linspace(0,np.pi,nv);U_,W_=np.meshgrid(u,w,indexing='ij')
    tw=np.array([.78,1.,.03]) if NHIN<.5 else np.array([.22,1.,-.10]);tw=tw*[1,s,1];tw/=np.linalg.norm(tw)
    f=np.array([0,0,1.]);x=np.cross(f,tw);x/=np.linalg.norm(x);y=np.cross(tw,x);R_=N.RM
    go=W_;dirs=(np.cos(go)[...,None]*tw+np.sin(go)[...,None]*(np.cos(U_)[...,None]*x+np.sin(U_)[...,None]*y));r_=R_*(1+.045*np.exp(-(go/.42)**4))
    P=(N.MAT*[1,s,1]+dirs*r_[...,None]).reshape(-1,3);go=go.ravel();U1=U_.ravel();q=np.random.default_rng(8);so=np.interp(U1,np.linspace(0,2*np.pi,241),np.r_[q.random(240),0]);so2=np.interp((U1*1+go*2)%(2*np.pi),np.linspace(0,2*np.pi,91),np.r_[q.random(90),0])
    ri=.62;k=go/ri;C=np.zeros((len(P),3))
    iris=np.stack([np.interp(np.clip(k+(so2-.5)*.18,0,1),[0,.32,.55,.80,1],c) for c in([1.,1.,.95,.74,.10],[.86,.70,.50,.26,.04],[.30,.16,.06,.02,.008])],1);iris*=(.55+.75*so)[:,None]
    hep=.080 if NHIN<.5 else .070;hx=go*np.cos(U1);hy=go*np.sin(U1);slit=np.clip((np.abs(hx)-hep*np.clip(1-(hy/.46)**2,0,1)**.6)/.018,0,1);iris*=slit[:,None]
    sc_=np.stack([.20*np.ones(len(P)),.145*np.ones(len(P)),.052*np.ones(len(P))],1)*(.7+.6*so)[:,None]*np.interp(k,[1,1.5,2.4],[1,.75,.22])[:,None];m=np.clip((k-.97)/.05,0,1)[:,None];C=iris*(1-m)+sc_*m
    f=[];idx=np.arange(nu*nv).reshape(nu,nv);A_,B_,C1,D1=idx,np.roll(idx,-1,0),np.roll(idx,-1,0)[:,1:],idx[:,1:];A_,B_=A_[:,:-1],B_[:,:-1];F_=np.concatenate([np.stack([A_,C1,B_],-1).reshape(-1,3),np.stack([A_,D1,C1],-1).reshape(-1,3)]);
    b=luoi(P,F_ if s<0 else F_[:,::-1],'mat');mauDinh(b,np.clip(C,0,1));t,nt,p=chat('mat');q=nt.nodes.new('ShaderNodeVertexColor');q.layer_name='mau';noi(nt,q.outputs[0],p.inputs['Base Color']);noi(nt,q.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=.38;p.inputs['Roughness'].default_value=.25;p.inputs['Coat Weight'].default_value=1;p.inputs['Coat Roughness'].default_value=.02;b.data.materials.append(t)
mat(-1);mat(1)
# lông
K=toc.Khoi('khoi.npz');L=toc.tat_ca(K,TOC);Q=np.concatenate([q[0].reshape(-1,3) for q in L]);R_=np.concatenate([q[1].ravel() for q in L])*(1/max(.35,TOC))**.35;Sg=np.concatenate([q[2].ravel() for q in L]);m_=L[0][0].shape[1];so=len(Q)//m_
hc=bpy.data.hair_curves.new('toc');hc.add_curves([m_]*so);hc.attributes['position'].data.foreach_set('vector',Q.astype('f4').ravel());at=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT');at.data.foreach_set('value',R_.astype('f4'))
u=np.tile(np.linspace(0,1,m_),so);k=np.clip(Sg*(.24+.90*np.clip(u*1.15,0,1)**.6),0,1);ct=np.stack([np.interp(k,[0,.25,.55,1],q) for q in([.010,.055,.36,.90],[.040,.145,.50,.93],[.055,.175,.52,.88])],1);at=hc.attributes.new('mau','FLOAT_COLOR','POINT');at.data.foreach_set('color',np.c_[ct,np.ones(len(ct))].astype('f4').ravel())
b=bpy.data.objects.new('toc',hc);sc.collection.objects.link(b);t=bpy.data.materials.new('toc');t.use_nodes=True;nt=t.node_tree;nt.nodes.clear();ou=nt.nodes.new('ShaderNodeOutputMaterial');h=nt.nodes.new('ShaderNodeBsdfHairPrincipled');h.parametrization='COLOR';h.inputs['Roughness'].default_value=.34;h.inputs['Radial Roughness'].default_value=.5
q=nt.nodes.new('ShaderNodeAttribute');q.attribute_name='mau';noi(nt,q.outputs['Color'],h.inputs['Color']);noi(nt,h.outputs[0],ou.inputs[0]);hc.materials.append(t);print('lông',so,'sợi',round(time.time()-t0,1))
# đèn, máy
def den(e,sz,p,mau_,toi=(0,0,1)):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=sz;l.color=mau_;ob=bpy.data.objects.new('l',l);sc.collection.objects.link(ob);ob.location=p;ob.rotation_euler=(mu.Vector(toi)-ob.location).to_track_quat('-Z','Y').to_euler()
den(7600,2.6,(8,-7,17),(1,.90,.74),(1,0,1));den(620,12,(-4,-20,-1),(.50,.78,1));den(4200,4,(-11,9,11),(.62,.88,1));den(700,8,(2,-6,-13),(.50,.78,.90))
g_=M.TAM-M.F*16+M.U*8.5+M.R*3.2;den(420,1.0,tuple(g_),(1,.97,.9),tuple(N.MAT*[1,-1,1])) # giọt sáng trong mắt
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.30,.42,.50,1);bg.inputs[1].default_value=.30
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=M.W/M.TL;c.clip_end=100;co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co
tam=M.TAM+(M.W/2-M.PX)/M.TL*M.R-(M.H/2-M.PY)/M.TL*M.U;co.location=mu.Vector(tam-M.F*30);co.rotation_euler=mu.Vector(M.F).to_track_quat('-Z','Y').to_euler()
r=sc.render;r.engine='CYCLES';cy=sc.cycles;cy.samples=MAU;cy.use_denoising=True;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.max_bounces=6;cy.transparent_max_bounces=8;r.film_transparent=True;r.resolution_x=int(M.W*TI);r.resolution_y=int(M.H*TI);sc.cycles_curves.shape='RIBBONS';sc.view_settings.view_transform='Raw';r.image_settings.file_format='OPEN_EXR';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='16'
if KH:r.use_border=True;r.use_crop_to_border=True;r.border_min_x,r.border_max_x=KH[0]/M.W,KH[2]/M.W;r.border_min_y,r.border_max_y=1-KH[3]/M.H,1-KH[1]/M.H
r.filepath=TEN+'.exr';bpy.ops.render.render(write_still=True);im=bpy.data.images.load(os.path.abspath(TEN+'.exr'));ww,hh_=im.size;B=np.empty(ww*hh_*4,'f4');im.pixels.foreach_get(B);np.save(TEN+'.npy',B.reshape(hh_,ww,4)[::-1].astype('f2'));print('xong',ww,hh_,round(time.time()-t0,1))
