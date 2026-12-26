import sys;sys.path.insert(0,'/tmp/claude-0/s/822811412030/scratchpad/ml')
from net import *;import onnxruntime as ort,cv2,glob
A='/tmp/claude-0/s/822811412030/scratchpad/art/'
im=Image.open(glob.glob(A+'*QL-MASTER-01.png')[0]).convert('RGB').crop((860,10,1340,450))
up=phong(im,'realesrgan-x4plus',4,128,10);up.save(A+'../ml/t/dau4.png')
s=ort.InferenceSession('/tmp/claude-0/s/822811412030/scratchpad/ml/dl/isnet.onnx');i=s.get_inputs()[0]
x=np.asarray(up.resize((1024,1024),Image.LANCZOS)).astype('f4')/255-.5;r=s.run(None,{i.name:x.transpose(2,0,1)[None]})[0][0][0];r=(r-r.min())/np.ptp(r);m=Image.fromarray((r*255).astype('u1')).resize(up.size,Image.BICUBIC);m.save(A+'../ml/t/dau4m.png')
from PIL import ImageDraw
v=up.convert('RGB').copy();d=ImageDraw.Draw(v)
for k in range(0,1920,200):d.line([(k,0),(k,1760)],fill=(255,0,0));d.text((k+4,4),str(k),fill=(255,255,0),font_size=34)
for k in range(0,1760,200):d.line([(0,k),(1920,k)],fill=(255,0,0));d.text((4,k+4),str(k),fill=(255,255,0),font_size=34)
o=Image.new('RGB',(1920,880));o.paste(v.resize((960,880)),(0,0));g=Image.new('RGB',up.size,(30,60,90));g.paste(up,(0,0),m);o.paste(g.resize((960,880)),(960,0));o.save(A+'../r.png')
