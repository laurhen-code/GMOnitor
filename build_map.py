"""Simplify open PSA/NAMRIA province boundaries (faeldon/philippines-json-maps) into SVG paths."""
import json,glob,math,sys
SRC=sys.argv[1]
K=math.cos(math.radians(12)); LON0,LAT1,S=116.8,21.2,60
def proj(p): return ((p[0]-LON0)*K*S,(LAT1-p[1])*S)
def dp(pts,tol):
    keep=[False]*len(pts); keep[0]=keep[-1]=True; st=[(0,len(pts)-1)]
    while st:
        a,b=st.pop(); (x1,y1),(x2,y2)=pts[a],pts[b]; best=0;bi=None
        L=math.hypot(x2-x1,y2-y1)
        for i in range(a+1,b):
            x,y=pts[i]
            d=abs((x2-x1)*(y1-y)-(x1-x)*(y2-y1))/L if L>1e-9 else math.hypot(x-x1,y-y1)
            if d>best: best,bi=d,i
        if best>tol: keep[bi]=True; st+= [(a,bi),(bi,b)]
    return [p for p,k in zip(pts,keep) if k]
def area(r): return abs(sum(r[i][0]*r[i-1][1]-r[i-1][0]*r[i][1] for i in range(len(r))))/2
REG={1:'1',2:'2',3:'3',4:'4A',17:'4B',5:'5',6:'6',7:'7',8:'8',9:'9',10:'10',11:'11',12:'12',13:'NCR',14:'CAR',16:'13',19:'ARMM'}
out=[]
for f in sorted(glob.glob(SRC+'/regions/lowres/*.json')):
    for ft in json.load(open(f))['features']:
        p=ft['properties']; g=ft['geometry']; name=p['adm2_en']
        code=p['adm1_psgc']//100000000
        # 2021-22 BPI table predates the Negros Island Region and Sulu's transfer out of BARMM
        r = ('6' if 'Occidental' in name else '7') if code==18 else REG[code]
        if name=='Sulu': r='ARMM'
        polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        rings=sorted([[proj(c) for c in poly[0]] for poly in polys],key=area,reverse=True)
        d=''
        for i,ring in enumerate(rings):
            if i and area(ring)<1.2: continue
            s=dp(ring,0.35)
            if len(s)<4: continue
            d+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in s)+'Z'
        out.append({'n':'Metro Manila' if code==13 else name,'r':r,'d':d})
json.dump(out,open('data/provinces.json','w'),separators=(',',':'))
print(len(out),len(open('data/provinces.json').read()))
