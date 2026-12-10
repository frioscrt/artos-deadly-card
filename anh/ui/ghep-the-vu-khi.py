# Ghép thẻ vũ khí cùng khung thẻ function (0.8): python3 -I ghep-the-vu-khi.py (cần Pillow; đọc tấm 10-vu-khi.png ở project files).
from PIL import Image, ImageDraw, ImageFilter
S=Image.open('/mnt/project-files/deadly-card/ui-moi-chatgpt/10-vu-khi.png').convert('RGB')
ids=['kiem','xich','o','drone','quat','micro','kiemtre','daobep']
U='/home/user/artos07/games/deadly-card/anh/ui7/'
tpl=Image.open(U+'fn-guard.webp').convert('RGBA'); W,H=tpl.size
# mặt nạ: vùng trong khung, trên vạch chia, chừa 4 góc hoa văn; mép mờ
m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
L,T,R,B=17,17,W-17,243
d.polygon([(L+34,T),(R-34,T),(R,T+34),(R,B),(L,B),(L,T+34)],fill=255)
m=m.filter(ImageFilter.GaussianBlur(4))
out=[]
for n,k in enumerate(ids):
  x0=47+315*(n%4); y0=95+537*(n//4)
  inner=S.crop((x0+14,y0+14,x0+264,y0+356))
  sc=max((R-L+8)/inner.width,(B-T+8)/inner.height)
  ia=inner.resize((round(inner.width*sc),round(inner.height*sc)),Image.LANCZOS)
  lay=Image.new('RGBA',(W,H),(0,0,0,0)); lay.paste(ia,((W-ia.width)//2,T-4))
  card=tpl.copy(); card.paste(lay,(0,0),m)
  card.save(U+f'vkc-{k}.webp',quality=92); out.append(card)
