import numpy as np
rng=np.random.default_rng(20261229); R=40000
def ar(n,phi,tr=0):
    e=rng.standard_normal((R,n))*np.sqrt(1-phi**2); x=np.empty((R,n)); x[:,0]=rng.standard_normal(R)
    for t in range(1,n): x[:,t]=phi*x[:,t-1]+e[:,t]
    return x+tr*np.arange(n)/(n-1)
print("A. No true change; false 'declining' alarm at least once")
for phi in (0,.3,.6):
    x=ar(24,phi); d=np.diff(x,axis=1)<0
    out=[]
    for N in (8,12,24):
        y=d[:,:N-1]; r3=(y[:,:-1]&y[:,1:]).any(1).mean()   # 3 successively lower readings
        r4=(y[:,:-2]&y[:,1:-1]&y[:,2:]).any(1).mean()
        out.append((N,float(round(r3,2)),float(round(r4,2))))
    b=(x[:,3:6].mean(1)-x[:,:3].mean(1)); s=np.array([abs(b)>.5]).mean()
    print("phi",phi,"(N, 3 falling in a row, 4 falling):",out,"|mean3-mean3|>0.5SD:",float(round(s,2)))
print("B. OLS slope test two-sided .05, naive df; power by n and total true change (SD units)")
from math import sqrt
T={5:3.182,8:2.447,10:2.306,12:2.228,20:2.101,30:2.048,40:2.024}
for phi in (0,.3):
  for n in (5,8,10,12,20,30,40):
    row=[]
    for tr in (0,.5,1,2):
        x=ar(n,phi,tr); t=np.arange(n)-(n-1)/2; b=(x*t).sum(1)/(t**2).sum(); res=x-x.mean(1,keepdims=True)-b[:,None]*t
        se=np.sqrt((res**2).sum(1)/(n-2)/(t**2).sum()); row.append(float(round((abs(b/se)>T[n]).mean(),2)))
    print("phi",phi,"n",n,"FA",row[0],"power .5SD/1SD/2SD",row[1:])
print("C. worst-of-k then next obs: next obs higher than worst")
for k in (5,10,20): x=ar(k+1,0); print(k,float(round((x[:,k]>x[:,:k].min(1)).mean(),3)))
print("C2. today is a bad day (<-1SD): next better prob, phi 0,.3")
for phi in (0,.3): x=ar(2,phi); m=x[:,0]<-1; print(phi,float(round((x[m,1]>x[m,0]).mean(),2)))
