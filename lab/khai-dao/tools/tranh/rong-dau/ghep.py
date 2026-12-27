# Xếp các trạng thái mắt cạnh nhau
import sys;from PIL import Image
A=[Image.open(k+'.webp') for k in sys.argv[2:]];w,h=A[0].size;o=Image.new('RGBA',(w*len(A),h));[o.paste(a,(i*w,0)) for i,a in enumerate(A)];o.save(sys.argv[1],quality=90,method=6,exact=True)
