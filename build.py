"""Assemble the single-file site: python3 build.py  ->  dist/index.html"""
import json,pathlib
r=pathlib.Path(__file__).parent
read=lambda p:(r/p).read_text(encoding='utf-8')
data=''.join(f'const {n}={read(f"data/{f}.json")};\n' for n,f in [('SOURCES','sources'),('PLACES','places'),('PROVINCES','provinces'),('EVENTS','events')])
js=data+read('src/data.js')+read('src/content.js')+read('src/app.js')
html=read('src/index.html').replace('/*CSS*/',read('src/styles.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
import base64
uri=lambda f,m:f'data:{m};base64,'+base64.b64encode((r/'assets'/f).read_bytes()).decode()
face=lambda fam,pkg,w:''.join(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url({uri(f"{pkg}-{sub}-{w}-normal.woff2","font/woff2")}) format("woff2");unicode-range:{rng}}}' for sub,rng in [('latin','U+0000-00FF,U+2000-206F,U+2212'),('latin-ext','U+0100-02AF,U+1E00-1EFF,U+20A0-20CF')])
fonts=''.join(face('Public Sans','public-sans',w) for w in (400,600,700))+face('Source Serif 4','source-serif-4',600)
html=html.replace('<style>','<style>'+fonts,1).replace('%LOGO%',uri('logo.png','image/png')).replace('%FAVICON%',uri('favicon.png','image/png'))
(r/'dist').mkdir(exist_ok=True);(r/'dist/index.html').write_text(html,encoding='utf-8')
print(len(html))
