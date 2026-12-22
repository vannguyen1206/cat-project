# Đối chiếu độc lập: PyEphem (VSOP87/XEphem), không dùng Astronomy Engine. Tạo oracle-ephem.json từ ca do script tự sinh.
import ephem, json, math, random
random.seed(13)
B=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']
def lon(body,dt):
    o=getattr(ephem,body)(); o.compute(dt, epoch=dt)
    return math.degrees(ephem.Ecliptic(o,epoch=dt).lon)%360
def angles(dt,lat,lon_):
    ob=ephem.Observer(); ob.date=dt; ob.lon=str(lon_); ob.lat=str(lat); ob.pressure=0
    lst=float(ob.sidereal_time())  # rad, apparent
    eps=ephem.Ecliptic(ephem.Equatorial(0,0,epoch=dt),epoch=dt) # not used
    # độ nghiêng thực: dùng ephem nutation? dùng độ nghiêng trung bình + nutation xấp xỉ qua ephem.Ecliptic của điểm cực
    pole=ephem.Equatorial('18:00:00','66:33:38.55',epoch=dt)  # cực hoàng đạo xấp xỉ
    # tính eps từ hoàng đạo: vĩ độ hoàng đạo của cực xích đạo = 90-eps
    npole=ephem.Equatorial(0,math.pi/2,epoch=dt); e=ephem.Ecliptic(npole,epoch=dt)
    eps_=math.pi/2-float(e.lat)
    asc=math.degrees(math.atan2(math.cos(lst),-math.sin(lst)*math.cos(eps_)-math.tan(math.radians(lat))*math.sin(eps_)))%360
    mc=math.degrees(math.atan2(math.sin(lst),math.cos(lst)*math.cos(eps_)))%360
    return asc,mc
cases=[]
places=[('Hà Nội',21.03,105.85),('TP.HCM',10.78,106.70),('Đà Nẵng',16.05,108.22),('Huế',16.46,107.59),('Cần Thơ',10.03,105.78)]
fixed=[(1976,1,1,0,0),(1976,2,29,23,59),(2024,2,29,12,0),(2000,1,1,0,0),(1999,12,31,23,30),(2023,6,21,3,0),(2024,3,20,10,6),(2024,9,22,17,44)]
for k in range(40):
    if k<len(fixed): y,m,d,h,mi=fixed[k]
    else: y=random.randint(1976,2025); m=random.randint(1,12); d=random.randint(1,28); h=random.randint(0,23); mi=random.choice([0,15,30,45,7,59])
    p=random.choice(places)
    utc=ephem.Date((y,m,d,h,mi,0))-7*ephem.hour
    asc,mc=angles(utc,p[1],p[2])
    cases.append({'y':y,'m':m,'d':d,'h':h,'mi':mi,'lat':p[1],'lon':p[2],'planets':[lon(b,utc) for b in B],'asc':asc,'mc':mc})
json.dump(cases,open('oracle-ephem.json','w'))
print(len(cases),'ca; ephem',ephem.__version__)
