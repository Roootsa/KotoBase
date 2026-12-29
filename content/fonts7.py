# Split JP fonts by codepoint, so kana alone needs only the compact first block.
from fontTools import subset
from fontTools.ttLib import TTFont
from pathlib import Path
pub=Path('public')
alltext=''.join(f.read_text() for f in pub.glob('*.js'))
chars={ord(c) for c in alltext if 0x3000<=ord(c)<=0x9fff or ord(c)>0xffff or 0xFF00<=ord(c)<=0xFFEF}
chars.update(range(0x3000,0x3100))
chunks=[(0x3000,0x30ff),(0xff00,0xffef),(0x20000,0x2ffff)]+[(n,n+0x7ff) for n in range(0x3100,0xa000,2048)]
css=''
fo=pub/'assets'/'jp'
fo.mkdir(exist_ok=True)
for label in ['Regular','Bold']:
 for i,(a,b) in enumerate(chunks):
  u={c for c in chars if a<=c<=b}
  if not u:continue
  if i>1 and label=='Bold':continue
  face=TTFont('/usr/share/fonts/opentype/noto/NotoSansCJK-'+label+'.ttc',fontNumber=0)
  if not set(face.getBestCmap()).intersection(u):continue
  opts=subset.Options();opts.hinting=False;opts.layout_features=[]
  job=subset.Subsetter(options=opts);job.populate(unicodes=u);job.subset(face)
  face.flavor='woff';out=label+str(i)+'.woff';face.save(fo/out)
  weight='600 900' if label=='Bold' else '400 500' if i<=1 else '400 900'
  css+=f"@font-face{{font-family:JP;src:url('/assets/jp/{out}');font-weight:{weight};font-display:swap;unicode-range:U+{a:X}-{b:X}}}\n"
(pub/'jp.css').write_text(css)
