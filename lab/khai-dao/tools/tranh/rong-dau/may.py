# Máy quay chung cho mọi bước. Ảnh cuối W×H, TL điểm ảnh mỗi đơn vị
import numpy as np,math
W,H,TL=1920,1240,106.
YAW,PIT=math.radians(20),math.radians(-5)
F=np.array([-math.sin(YAW)*math.cos(PIT),math.cos(YAW)*math.cos(PIT),-math.sin(PIT)]) # hướng nhìn
R=np.cross(F,[0,0,1]);R/=np.linalg.norm(R);U=np.cross(R,F)
TAM=np.array([-1.0,0,1.25]);PX,PY=960,640 # TAM rơi vào điểm ảnh này
def chieu(P):
    q=np.asarray(P)-TAM;return PX+q@R*TL,PY-q@U*TL,q@F
