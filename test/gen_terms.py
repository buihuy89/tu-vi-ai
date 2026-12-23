import sys,datetime as dt;sys.path.insert(0,'engine')
import laso
A,B=1899,2061
out=[]
for y in range(A,B+1):
    t=laso.terms(y); assert len(t)==12 and [b for _,b in t]==[1,2,3,4,5,6,7,8,9,10,11,0],(y,t)
    out.append(".".join(str(int((x-dt.datetime(y,1,1)).total_seconds())) for x,_ in t))
open('site/terms.js','w').write("// Giờ giao 12 tiết (từ Tiểu Hàn), số giây tính từ 0h ngày 1/1 mỗi năm, UTC+8. Xuất từ sxtwl.\nconst TERMS_FROM="+str(A)+";\nconst TERMS=[\n"+",\n".join('"%s"'%o for o in out)+"\n];\n")
