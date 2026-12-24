# Vista previa 1200x630: foto real + título
from PIL import Image,ImageDraw,ImageFont,ImageOps
import os
src=next((f for f in('img/hero.jpg','img/aula.jpg','img/robot.jpg') if os.path.exists(f)),None)
im=ImageOps.fit(Image.open(src).convert('RGB'),(1200,630)).convert('RGBA') if src else Image.new('RGBA',(1200,630),(10,74,56,255))
ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov)
for y in range(200,630):d.line([(0,y),(1200,y)],fill=(6,53,40,min(245,int(245*(y-200)/170))))
im=Image.alpha_composite(im,ov).convert('RGB');d=ImageDraw.Draw(im)
def ft(n):
  f=ImageFont.truetype('fonts/bricolage.woff2',n);f.set_variation_by_axes([800 if a['name'] in(b'Weight','Weight') else a['default'] for a in f.get_variation_axes()]);return f
d.text((56,350),'Ya no es el aparato.',font=ft(76),fill='#cfe3da');d.text((56,434),'Es el estudiante.',font=ft(76),fill='white')
d.text((58,548),'Rumbo AulaTech: cinco retos para empezar hoy',font=ft(34),fill='#ffb27a')
im.save('img/og.jpg',quality=88)
