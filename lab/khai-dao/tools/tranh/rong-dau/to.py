# Tô: chỉnh sáng, chia tông, nét cọ, xuất RGBA. to.py vào ra.png [r,g,b nền] | to.py vào ra.webp [bề rộng mép tan]
import sys,numpy as np,cv2
def co(c,a,r=4,q=6): # Kuwahara tám múi: gom màu theo mảng, giữ nét ranh
    y,x=np.mgrid[-r:r+1,-r:r+1].astype('f4');g=np.exp(-(x*x+y*y)/(2*(r*.55)**2))*(x*x+y*y<=(r+.4)**2);t=np.arctan2(y,x);W=0;O=0
    for k in range(8):
        d=np.abs((t-k*np.pi/4+np.pi)%(2*np.pi)-np.pi);m=g*np.clip(1.25-d/(np.pi/8*1.25),0,1);m[r,r]=g[r,r]*.4;m/=m.sum();A=cv2.filter2D(a,-1,m)+1e-4;M=cv2.filter2D(c*a[...,None],-1,m)/A[...,None];V=cv2.filter2D((c*c)*a[...,None],-1,m)/A[...,None]-M*M;w=1/(1+(np.sqrt(np.clip(V.sum(-1),0,None))*42)**q)+1e-6;O=O+M*w[...,None];W=W+w
    return O/W[...,None]
def sang(A,ve=True,r=4):
    a=np.clip(A[...,3],0,1);c=np.clip(A[...,:3]/np.maximum(a,1e-3)[...,None],0,None).astype('f4')
    c=c*(1+c*.18)/(1+c*.62)*1.34;L=(c@np.array([.25,.65,.10],'f4'))[...,None];c=L+(c-L)*1.12;s=np.clip(c,0,1)**(1/2.2);s=s+(s*s*(3-2*s)-s)*.55
    L=(s@np.array([.25,.65,.10],'f4'))[...,None];s=s+(1-L)**3*np.array([-.012,.004,.022],'f4')+np.clip(L-.45,0,1)*np.array([.075,.030,-.065],'f4') # tối ngả chàm, sáng ngả nắng
    m=s.max(-1,keepdims=True);g=np.where(m>.80,.80+.17*np.tanh((m-.80)/.17),m);s=s*g/np.maximum(m,1e-4) # đừng cháy trắng ở bờm
    s=np.clip(s,0,1).astype('f4')
    if ve:
        k=co(s,a.astype('f4'),r);net=s-cv2.GaussianBlur(s,(0,0),1.6);s=np.clip(k*.78+s*.22+net*.55,0,1)
    return s,a
if __name__=='__main__':
    A=np.load(sys.argv[1]+'.npy').astype('f4');s,a=sang(A,r=4 if A.shape[1]>1200 else 2)
    if sys.argv[2].endswith('.webp'):
        from PIL import Image;b=s.copy();m=(a>.02).astype('f4')
        for g in(2,6,16):
            w=cv2.GaussianBlur(m,(0,0),g);q=(m==0)&(w>.01);b[q]=(cv2.GaussianBlur(b*m[...,None],(0,0),g)[q]/w[q][:,None]);m=np.maximum(m,q)
        if len(sys.argv)>3: # tranh chồng: mép tan dần trong ngần ấy điểm ảnh
            f=int(sys.argv[3]);h,w=a.shape;y,x=np.mgrid[0:h,0:w];q=np.clip(np.minimum(np.minimum(x,w-1-x),np.minimum(y,h-1-y))/f,0,1);a=a*q*q*(3-2*q)
        Image.fromarray((np.dstack([b,a])*255).round().astype('u1'),'RGBA').save(sys.argv[2],quality=88,method=6,exact=True)
    else:bg=np.array([.44,.52,.55]) if len(sys.argv)<4 else np.array([float(q) for q in sys.argv[3].split(',')]);cv2.imwrite(sys.argv[2],((s*a[...,None]+bg*(1-a[...,None]))[...,::-1]*255).round().astype('u1'))
