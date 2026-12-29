import sys,rdata,pandas as pd,warnings
warnings.filterwarnings('ignore')
src,out=sys.argv[1:]
for n in ['assessment','course','student','student_assessment','student_registration','vle','student_vle']:
    d=rdata.read_rda(f'{src}/{n}.rda'); k=list(d)[0]; df=d[k]; df=pd.DataFrame(df); df.to_pickle(f'{out}/{n}.pkl'); print(n,df.shape); print(df.head(3).to_string())
