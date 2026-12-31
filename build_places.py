"""City/municipality search index from the same open boundary set: python3 build_places.py <geojson dir>"""
import json,glob,sys
SRC=sys.argv[1]; prov={}
for f in glob.glob(SRC+'/regions/lowres/*.json'):
    for ft in json.load(open(f))['features']:
        p=ft['properties']; prov[p['adm2_psgc']]='Metro Manila' if p['adm1_psgc']==1300000000 else p['adm2_en']
def area(r): return sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r)))/2
def centre(r):
    a=area(r) or 1e-12
    return [sum((r[i-1][k]+r[i][k])*(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1]) for i in range(len(r)))/(6*a) for k in (0,1)]
out=[];miss=set()
for f in glob.glob(SRC+'/provdists/lowres/*.json'):
    for ft in json.load(open(f))['features']:
        p=ft['properties']; g=ft['geometry']
        if not g: continue
        polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        x,y=centre(max((q[0] for q in polys),key=lambda r:abs(area(r))))
        pv=prov.get(p['adm2_psgc'])
        if not pv: miss.add(p['adm2_psgc']); pv=''
        out.append([p['adm3_en'],pv,round(y,3),round(x,3)])
out.sort()
json.dump(out,open('data/places.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),'unmatched',miss)
