import json,csv,unicodedata
from pathlib import Path
from datetime import datetime,timezone
from zoneinfo import ZoneInfo
p=Path(__file__).resolve().parent
def load(n):return json.loads((p/n).read_text())
f=load('F01.json');l=load('LS.json');h=load('house-vectors.json');k=load('CAT_Knowledge_Seed.json')
assert (len(f),len(l),len(h),len(k['intents']),len(k['tests']))==(18,20,12,28,44)
with (p/'results.csv').open(encoding='utf-8-sig') as file:
 rows=list(csv.reader(file))[1:]
assert len(rows)==50 and len(set(r[0] for r in rows))==50
assert [r[0] for r in rows]==[r['id'] for r in f+l+h]
x=load('fixtures.json')
assert [a['code']+'@'+str(a['version']) for a in x['articles'] if a['status']=='approved']==f[0]['expected']
a=f[3]['input'].copy();b=f[4]['input'].copy()
assert a.pop('renderedScope')!=b.pop('renderedScope') and a==b
for t in h:
 a,b=round(t['ascDeg']*100),round(t['pointDeg']*100)
 for start,key in [(a//3000*3000,'wholeSign'),(a,'equalFromAsc')]:
  bounds=[(start+i*3000)%36000 for i in range(12)]
  assert [i+1 for i,v in enumerate(bounds) if (b-v)%36000<3000]==[t[key]]
for i,expected in [(0,['2000-02-29 01:30']),(3,['2000-02-28 17:00']),(5,[]),(6,['2024-11-03 05:30','2024-11-03 06:30'])]:
 d=l[i]['input'];z=ZoneInfo(d['zone']);dt=datetime.fromisoformat(d['date']+'T'+d['time'])
 times={dt.replace(tzinfo=z,fold=j).astimezone(timezone.utc) for j in (0,1)}
 assert sorted(t.strftime('%Y-%m-%d %H:%M') for t in times if t.astimezone(z).replace(tzinfo=None)==dt)==expected
for t in l[10:12]:
 s=unicodedata.normalize('NFD',t['input']['birthName']).upper().replace('Đ','D')
 assert ' '.join(''.join(c for c in s if not unicodedata.combining(c)).split())=='DANG THUY Y'
print('Fixture checks passed. CAT app not run.')
