# phóng nét bằng Real-ESRGAN (ncnn, CPU) theo ô có đệm
import ncnn,numpy as np,time
from PIL import Image
D='/tmp/claude-0/s/822811412030/scratchpad/ml/x/esr/models/'
_c={}
def net(name):
    if name not in _c:
        n=ncnn.Net();n.opt.num_threads=4;n.opt.use_vulkan_compute=False;n.load_param(D+name+'.param');n.load_model(D+name+'.bin');_c[name]=n
    return _c[name]
def phong(im,name='realesr-animevideov3-x2',tl=2,o=192,dem=12):
    a=np.asarray(im.convert('RGB')).astype('f4')/255;H,W=a.shape[:2];out=np.zeros((H*tl,W*tl,3),'f4');p=np.pad(a,((dem,dem),(dem,dem),(0,0)),'reflect')
    for y in range(0,H,o):
        for x in range(0,W,o):
            h,w=min(o,H-y),min(o,W-x);t=p[y:y+h+2*dem,x:x+w+2*dem].transpose(2,0,1).copy()
            ex=net(name).create_extractor();ex.input('data',ncnn.Mat(t));_,r=ex.extract('output');r=np.array(r).transpose(1,2,0)
            out[y*tl:(y+h)*tl,x*tl:(x+w)*tl]=r[dem*tl:(dem+h)*tl,dem*tl:(dem+w)*tl]
    return Image.fromarray((np.clip(out,0,1)*255).round().astype('u1'))
