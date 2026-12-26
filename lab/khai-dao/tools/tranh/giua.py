# chèn khung giữa: a,b RGBA → trung bình theo RIFE trên nền xám + mặt nạ
import subprocess,os,sys
from PIL import Image
import numpy as np
B='/tmp/claude-0/s/822811412030/scratchpad/ml/x/rife/rife-ncnn-vulkan-20221029-ubuntu/'
def rife(a,b,t=.5,tag='z'):
    d='/tmp/claude-0/s/822811412030/scratchpad/ml/t/';p=[d+f'{tag}{k}.png' for k in('a','b','o')]
    a.save(p[0]);b.save(p[1]);subprocess.run(['./rife-ncnn-vulkan','-0',p[0],'-1',p[1],'-o',p[2],'-g','-1','-m','rife-v4.6','-s',str(t)],cwd=B,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True);return Image.open(p[2]).convert('RGB')
def giua(a,b,t=.5,tag='z'):
    W=(a.width+63)//32*32;H=(a.height+63)//32*32;o=((W-a.width)//2,(H-a.height)//2)
    def nen(i,c):x=Image.new('RGB',(W,H),(c,)*3);x.paste(i,o,i);return x
    k=rife(nen(a,0),nen(b,0),t,tag);w=rife(nen(a,255),nen(b,255),t,tag)
    K,Wt=np.asarray(k).astype(float),np.asarray(w).astype(float);al=np.clip(255-(Wt-K).mean(-1),0,255);al[al<14]=0
    rgb=np.clip(K/np.maximum(al,1)[...,None]*255,0,255);r=np.dstack([rgb,al]).astype('u1');return Image.fromarray(r,'RGBA').crop((o[0],o[1],o[0]+a.width,o[1]+a.height))
