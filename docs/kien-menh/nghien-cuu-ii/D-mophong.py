# Mô phỏng "quy luật riêng" trong sổ cá nhân. Chạy: python3 D-mophong.py   (chỉ thư viện chuẩn, hạt giống cố định)
import random
SEED=20261229
def log(n,K,q,py):
    """n lần ghi, K dấu có/không; py(tags)->xác suất kết quả tốt"""
    T=[[random.random()<q for _ in range(K)] for _ in range(n)]
    return T,[random.random()<py(t) for t in T]
def score(T,y,k,good):
    a=sum(1 for t,o in zip(T,y) if t[k] and o==good); m=sum(t[k] for t in T)
    c=sum(1 for t,o in zip(T,y) if not t[k] and o==good); r=len(T)-m
    return a,m,c,r
def naive(T,y,K):   # luật ngây thơ: >=3 lần và >=75% trúng
    return any(a>=3 and a/m>=.75 for k in range(K) for g in (True,False) for a,m,c,r in [score(T,y,k,g)] if m)
def cand(T,y,K):    # luật có đối chiếu: thêm >=3 lần KHÔNG có dấu và chênh >=40 điểm; trả về ứng viên mạnh nhất
    best=None
    for k in range(K):
        for g in (True,False):
            a,m,c,r=score(T,y,k,g)
            if m>=3 and r>=3 and a>=3 and a/m>=.75 and a/m-c/r>=.4:
                d=a/m-c/r
                if best is None or d>best[0]: best=(d,k,g)
    return best
def prospective(k,g,K,q,py,m=6,need=5,gap=.3):  # khóa một câu, đợi m lần mới có dấu, so với các lần không có dấu cùng thời gian
    a=mm=c=r=0
    while mm<m or r<4:
        t=[random.random()<q for _ in range(K)];o=random.random()<py(t)
        if t[k]:
            if mm<m: mm+=1;a+=o==g
        else: r+=1;c+=o==g
    return a>=need and a/mm-c/r>=gap
def run(n,K,py,truth=None,N=20000,q=.4):
    random.seed(SEED+n*100+K+(1 if truth is not None else 0));nv=cd=ps=tr=0
    for _ in range(N):
        T,y=log(n,K,q,py);nv+=naive(T,y,K);b=cand(T,y,K)
        if b:
            cd+=1
            if prospective(b[1],b[2],K,q,py):
                ps+=1
                if truth is not None and b[1]==truth and b[2]: tr+=1
    return nv/N,cd/N,ps/N,tr/N
if __name__=='__main__':
    print('KHÔNG có quy luật thật (kết quả tốt 50%): n K | ngây thơ | có đối chiếu | qua cả kiểm tiến cứu')
    for n in (6,10,20,40):
        for K in (1,5,15): print(n,K,*('%.3f'%v for v in run(n,K,lambda t:.5)[:3]))
    print('CÓ quy luật thật ở dấu 0 (80% so với 30%): n K | ngây thơ | có đối chiếu | qua kiểm | qua kiểm và đúng dấu')
    for n in (6,10,20,40):
        for K in (1,5,15): print(n,K,*('%.3f'%v for v in run(n,K,lambda t:.8 if t[0] else .3,0)))
