# ART LAB 3.2 · Bảng khung từ video quay (để xem nhanh không cần mở video).
# Chạy: python3 tools/quy-lao/bang-khung.py <video.mp4> <ảnh-ra> [bước-giây=1] [cột=6] [crop=x:y:w:h]
import subprocess, sys, tempfile, glob, os
from PIL import Image, ImageDraw
v,out=sys.argv[1],sys.argv[2]; step=float(sys.argv[3]) if len(sys.argv)>3 else 1; cols=int(sys.argv[4]) if len(sys.argv)>4 else 6
crop=sys.argv[5] if len(sys.argv)>5 else None
d=tempfile.mkdtemp(); vf=f"fps={1/step}"+(f",crop={crop}" if crop else "")+",scale=iw/2:-1"
subprocess.run(['ffmpeg','-loglevel','error','-i',v,'-vf',vf,f'{d}/%04d.png'],check=True)
fs=sorted(glob.glob(f'{d}/*.png')); ims=[Image.open(f).convert('RGB') for f in fs]; W,H=ims[0].size
rows=(len(ims)+cols-1)//cols; sheet=Image.new('RGB',(cols*W,rows*H))
for i,im in enumerate(ims):
    ImageDraw.Draw(im).text((4,3),f'{i*step:.1f}s',fill=(255,240,120)); sheet.paste(im,((i%cols)*W,(i//cols)*H))
sheet.save(out); print(out,len(ims),'khung')
