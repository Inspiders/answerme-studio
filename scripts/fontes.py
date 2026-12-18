"""Matrizes de desenho da Answerme. Requer fonttools e brotli."""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
import unicodedata as ud
out=Path(__file__).resolve().parents[1]/'assets/estudio/colecao/fontes'
out.mkdir(parents=True,exist_ok=True)
letters="""0e11111f111111 1e11111e11111e 0f10101010100f 1e11111111111e 1f10101e10101f 1f10101e101010
0f10101711110f 1111111f111111 0e04040404040e 0702020202120c 11121418141211 1010101010101f
111b1515111111 11191915131311 0e11111111110e 1e11111e101010 0e11111115120d 1e11111e141211
0f10100e01011e 1f040404040404 1111111111110e 11111111110a04 1111111515150a 11110a040a1111
11110a04040404 1f01020408101f 0e11131519110e 040c040404040e 0e11010204081f 1e01010e01011e
02060a121f0202 1f10101e01011e 0e10101e11110e 1f010204080808 0e11110e11110e 0e11110f01010e"""
mat=dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',letters.split(),strict=True))
mat.update(dict(zip(' .,:;!?-+/()=&%#@[]|*_',"""00000000000000 00000000000004 00000000000408 00000400000400 00000400000408
04040404040004 0e110102040004 0000000e000000 0004041f040400 01010204081010
02040808080402 08040202020408 00001f001f0000 0c12140815120d 19190204081313
0a0a1f0a1f0a0a 0e11171517100e 0e08080808080e 0e02020202020e 04040404040404 00150e1f0e1500 0000000000001f""".split(),strict=True)))
acc={'\u0301':[2,4],'\u0300':[8,4],'\u0302':[4,10],'\u0303':[9,22],'\u0308':[0,10]}
for kind in ['Ponto','Bloco']:
    family='Answerme '+kind
    glyphs={};metrics={};cmap={}
    for c in list(mat)+list("ÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ"):
        base,*suffix=ud.normalize('NFD',c)
        rows=[0,0,0]+list(bytes.fromhex(mat[base]))+[0,0]
        if suffix:
            if suffix[0]=='\u0327':rows[-2:]=[2,4]
            else:rows[:2]=acc[suffix[0]]
        pen=TTGlyphPen(None)
        cols=[x for r in rows for x in range(5) if r&(16>>x)] or [0,2]
        for j,r in enumerate(rows):
            x=0
            while x<5:
                if not r&(16>>x):x+=1;continue
                end=x+1
                if kind=='Bloco':
                    while end<5 and r&(16>>end):end+=1
                a=(x-min(cols))*100+44;b=(9-j)*100
                if kind=='Ponto':
                    a+=8;b+=8
                    pen.moveTo((a,b+42))
                    for px,py,ex,ey in [(0,84,42,84),(84,84,84,42),(84,0,42,0),(0,0,0,42)]:
                        pen.qCurveTo((a+px,b+py),(a+ex,b+ey))
                else:
                    w=(end-x)*100
                    pen.moveTo((a,b));pen.lineTo((a,b+100));pen.lineTo((a+w,b+100));pen.lineTo((a+w,b))
                pen.closePath();x=end
        name='uni%04X'%ord(c)
        glyphs[name]=pen.glyph()
        metrics[name]=(100*(max(cols)-min(cols)+1)+88,0 if c==' ' else 52 if kind=='Ponto' else 44)
        for k in (c,c.lower()):cmap[ord(k)]=name
    glyphs['.notdef']=TTGlyphPen(None).glyph();metrics['.notdef']=(500,0)
    fb=FontBuilder(1000,isTTF=True)
    fb.setupGlyphOrder(['.notdef']+list(glyphs)[:-1])
    fb.setupCharacterMap(cmap);fb.setupGlyf(glyphs);fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=1040,descent=-220)
    fb.setupNameTable(dict(familyName=family,styleName='Regular',fullName=family,psName='Answerme'+kind+'-Regular',uniqueFontIdentifier=family+' 1.0',version='Version 1.0'))
    fb.setupOS2(sTypoAscender=1040,sTypoDescender=-220,usWinAscent=1040,usWinDescent=220,sCapHeight=700)
    fb.setupPost();fb.setupMaxp()
    fb.save(out/(kind.lower()+'.ttf'))
    fb.font.flavor='woff2'
    fb.save(out/(kind.lower()+'.woff2'))
    print(family,len(cmap))
