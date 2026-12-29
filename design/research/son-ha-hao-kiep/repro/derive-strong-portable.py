"""Create painterly guard frames from approved hermit sprite; no generative service.
Smooth inverse sampling keeps clothing pixels, silhouette identity and anchored boots.
The right forearm is isolated/rotated around the elbow for the braced sword grip.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import map_coordinates
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('hermit_source',help='Exact existing Thiên Mệnh assets/cinematic/hermit.webp')
parser.add_argument('output_dir',help='A separate output directory')
args=parser.parse_args()
BASE=Path(args.hermit_source).resolve()
OUT=Path(args.output_dir).resolve();OUT.mkdir(parents=True,exist_ok=True)
W,H=480,700; X0,Y0=113,15
orig=Image.open(BASE).convert('RGBA'); src=Image.new('RGBA',(W,H));src.alpha_composite(orig,(X0,Y0))
# Existing source forearm is a contiguous separately painted surface. Cut at elbow.
armmask=Image.new('L',(W,H));d=ImageDraw.Draw(armmask)
d.polygon([(X0+x,Y0+y) for x,y in [(184,245),(214,251),(222,280),(220,324),(216,347),(203,367),(182,349),(174,322),(177,275),(181,254)]],fill=255)
armmask=armmask.filter(ImageFilter.GaussianBlur(1.2)); arm=src.copy(); arm.putalpha(Image.fromarray((np.asarray(src.getchannel('A')).astype(float)*np.asarray(armmask)/255).astype('uint8')))
body=src.copy();body.putalpha(Image.fromarray((np.asarray(src.getchannel('A')).astype(float)*(255-np.asarray(armmask))/255).astype('uint8')))
# Paint behind original forearm by reusing neighboring fabric, then remove transparent silhouette.
# The removed arm lies on the outside of torso, so only a tiny interior edge is retained.
Y,X=np.mgrid[:H,:W];
arr=np.asarray(src).astype(float)
body_arr=np.asarray(body).copy();
for py in range(Y0+248,Y0+365):
 # neighboring robe strip retains texture at interior interface
 edge=int(X0+180-max(0,(py-(Y0+290)))*.04)
 for px in range(edge-5,edge+3):
  if body_arr[py,px,3]<100 and arr[py,px-9,3]>180:body_arr[py,px]=arr[py,px-9]
body=Image.fromarray(body_arr)

def deform(im, lean=0, crouch=0, spread=0, gait=0, swing=0, gust=0, lift=0):
 a=np.asarray(im).astype(np.float32)/255; ap=a.copy();ap[:,:,:3]*=ap[:,:,3,None]
 yy=Y-Y0; xx=X-X0
 # Upper body moves horizontally over the planted rear foot. Feet remain anchored.
 sh=np.interp(yy,[0,110,240,350,470,550,650,700],[lean,lean,lean*.85,lean*.50,lean*.23,0,0,0])
 # Crouch compresses torso/legs smoothly, preserving head anatomy and boot contact.
 sy=np.interp(yy,[0,120,250,370,460,550,665],[crouch,crouch,crouch,crouch*.78,crouch*.45,crouch*.2,0])
 # Separate foot spread and gait on lower legs only; continuous blend avoids crotch seams.
 leg=np.clip((yy-410)/125,0,1); side=np.tanh((xx-111)/18)
 boot=np.clip((yy-475)/75,0,1)
 sh+=leg*(spread+gait)*((1-boot)*np.clip((xx-111)/115,-1.5,1.5)*.8+boot*np.sign(xx-111)*.44)
 sy-=leg*np.clip((side*lift+abs(lift))*.5,0,100)
 # Local motion in rear cloak edges; torso and face protected.
 cape=np.clip((105-xx)/95,0,1)*np.clip((yy-95)/100,0,1)*np.clip((470-yy)/100,0,1)
 sh-=gust*cape
 hair=np.clip((105-xx)/60,0,1)*np.clip((yy-25)/40,0,1)*np.clip((150-yy)/55,0,1)
 sh-=gust*.45*hair
 # Left arm animation uses a small shift at the wrist only.
 sh-=np.clip((yy-225)/100,0,1)*np.clip((380-yy)/32,0,1)*np.clip((90-xx)/50,0,1)*swing
 coords=[Y-sy,X-sh]; out=np.stack([map_coordinates(ap[:,:,i],coords,order=1,mode='constant') for i in range(4)],-1)
 crossed=(yy>530)&(((xx<111)&(X-sh-X0>111))|((xx>111)&(X-sh-X0<111)))
 out[crossed]=0
 out[:,:,:3]/=np.maximum(out[:,:,3,None],1e-6)
 return Image.fromarray(np.uint8(np.clip(out,0,1)*255),'RGBA')

def pose(lean=0,crouch=0,spread=0,gait=0,swing=0,gust=0,lift=0,arm_angle=None,arm_shift=(0,0)):
 if arm_angle is None:return deform(src,lean,crouch,spread,gait,swing,gust,lift)
 # Rotate around fixed elbow, then apply same broad posture transform.
 a=arm.rotate(arm_angle,resample=Image.Resampling.BICUBIC,center=(X0+197,Y0+249),expand=False)
 if arm_shift!=(0,0):a=a.transform(a.size,Image.Transform.AFFINE,(1,0,-arm_shift[0],0,1,-arm_shift[1]),Image.Resampling.BICUBIC)
 combined=body.copy();combined.alpha_composite(a)
 return deform(combined,lean,crouch,spread,gait,swing,gust,lift)

frames=[pose(), # 0 idle
 pose(13,16,13,arm_angle=38,gust=8), # 1 approach earth
 pose(30,37,28,arm_angle=61,gust=14), # 2 shoulder effort
 pose(45,48,38,arm_angle=74,gust=22), # 3 thrust
 pose(17,14,26,arm_angle=34,gust=8), # 4 recover
 pose(24,20,40,arm_angle=42,gust=15), # 5 set stance
 pose(43,53,65,arm_angle=55,gust=38), # 6 brace planted
 pose(62,80,76,arm_angle=58,gust=63), # 7 crest strain
 pose(44,65,74,arm_angle=61,gust=68), # 8 intercept
 pose(14,32,42,arm_angle=38,gust=12), # 9 exhausted
 pose(8,12,24,arm_angle=18,gust=5), # 10 release
]
for i in range(12):
 theta=i*np.pi*2/12
 frames.append(pose(2*np.sin(theta),4+8*abs(np.sin(theta)),7,gait=28*np.cos(theta),swing=18*np.sin(theta),gust=4,lift=40*np.sin(theta)))
# compress whole atlas to half-resolution for a well-sampled ~100 px game sprite.
fw,fh=240,350; cols=6; rows=(len(frames)+cols-1)//cols
atlas=Image.new('RGBA',(fw*cols,fh*rows))
for i,f in enumerate(frames):atlas.alpha_composite(f.resize((fw,fh),Image.Resampling.LANCZOS),((i%cols)*fw,(i//cols)*fh))
atlas.save(OUT/'guard-poses.webp',lossless=True,method=6)
# QA contact sheet, enlarged enough for inspection
preview=Image.new('RGBA',(cols*130,rows*190),(61,78,72,255))
for i,f in enumerate(frames):
 f=f.resize((130,190),Image.Resampling.LANCZOS);preview.alpha_composite(f,((i%cols)*130,(i//cols)*190))
 d=ImageDraw.Draw(preview);d.text(((i%cols)*130+3,(i//cols)*190+3),str(i),fill='#eee0c8')
preview.convert('RGB').save(OUT/'guard-poses-preview.jpg',quality=92)
