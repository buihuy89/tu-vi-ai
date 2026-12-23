import sys,random,json,io,contextlib,subprocess,datetime as dt;sys.path.insert(0,'engine')
import laso
random.seed(7);cases=[]
sp=[("1985-01-21","08:00"),("1985-02-10","08:00"),("1990-01-31","23:30"),("2024-02-04","15:27"),("2000-02-29","00:10")]
for i in range(3000):
    d=dt.date(1940,1,1)+dt.timedelta(days=random.randrange((dt.date(2026,12,31)-dt.date(1940,1,1)).days))
    ng,gi=(sp[i] if i<len(sp) else (str(d),"%02d:%02d"%(random.randrange(24),random.randrange(60))))
    cases.append(dict(ngay=ng,gio=gi,gioi=random.choice(["nam","nu"]),tz=random.choice([7,7,8,9,-5]),namXem=random.randint(2024,2040),lich=random.choice(["tq","vn"]),tyMuon=random.choice(["sang-ngay","giu-ngay"]),nhuan=random.choice(["chia15","thang-do","thang-sau"])))
json.dump(cases,open('/tmp/cases.json','w'))
js=json.loads(subprocess.check_output(["node","-e","const fs=require('fs'),vm=require('vm');const m={exports:{}};vm.runInNewContext(fs.readFileSync('site/terms.js','utf8')+fs.readFileSync('site/engine.js','utf8'),{module:m});console.log(JSON.stringify(JSON.parse(fs.readFileSync('/tmp/cases.json')).map(c=>m.exports.lapLaSo(c).text)))"],text=True))
bad=0
for c,j in zip(cases,js):
    sys.argv=["x","--ngay",c["ngay"],"--gio",c["gio"],"--gioi",c["gioi"],"--tz=%d"%c["tz"],"--nam-xem",str(c["namXem"]),"--lich",c["lich"],"--ty-muon",c["tyMuon"],"--nhuan",c["nhuan"]]
    b=io.StringIO()
    with contextlib.redirect_stdout(b): laso.main()
    if b.getvalue()!=j:
        bad+=1
        if bad<=4:
            print(c);[print(" PY",x,"\n JS",y) for x,y in zip(b.getvalue().split("\n"),j.split("\n")) if x!=y][:3]
print("cases",len(cases),"mismatch",bad)
