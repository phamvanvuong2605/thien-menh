# Khối có mí khép: mi.py <0..1> <tệp ra>
import sys;sys.path.insert(0,'.');import numpy as np,nan as N
v=float(np.load('khoi.npz')['v']);g,d=N.dau(v,mi_=float(sys.argv[1]));j=int(round((0-g.o[1])/g.v));np.savez(sys.argv[2],d=np.minimum(d[:,j:,:],1.),o=np.array([g.o[0],g.o[1]+j*g.v,g.o[2]]),v=v)
