// Chép tay từ lá số tuvi.vn #13405: nam, 01/01/1911 12:30, năm xem 2026.
const {lapLaSo,laSoViet}=require('./load.js');
const A=`Tỵ|Phu Thê|103|11|Bệnh|Huynh|Quan|Liêm Trinh H,Tham Lang H|Hồng Loan,Long Đức,Thiên Tài,Thiên Thọ,L.Lộc Tồn|Địa Không Đ,Địa Kiếp,Đại Hao,Đẩu Quân,L.Hóa Kỵ
Ngọ|Huynh Đệ|113|12|Tử|Mệnh|Nô|Cự Môn V|Địa Giải,Thiên Phúc,Thiên Khôi,L.Văn Khúc|Bạch Hổ,Phục Binh,L.Thái Tuế,L.Kình Dương
Mùi|Mệnh|3|1|Mộ|Phụ|Di|Thiên Tướng Đ|Thiên Giải,Thiên Đức,Phúc Đức|Hỏa Tinh H,Đà La Đ,Quả Tú,Quan Phủ
Thân|Phụ Mẫu|13|2|Tuyệt|Phúc|Tật|Thiên Lương V,Thiên Đồng M|Phong Cáo,Lộc Tồn B,Thiên Mã H,Bác Sỹ,L.Văn Xương,L.Thiên Mã,L.Hóa Lộc|Thiên Hình Đ,Thiên Khốc H,Điếu Khách,L.Tang Môn,Hóa Kỵ
Dậu|Phúc Đức|23|3|Thai|Điền|Tài|Vũ Khúc Đ,Thất Sát H|Lực Sỹ,L.Hồng Loan,L.Thiên Việt,Hóa Quyền|Linh Tinh H,Kình Dương H,Trực Phù
Tuất|Điền Trạch|33|4|Dưỡng|Quan|Tử|Thái Dương H|Văn Khúc Đ,Hoa Cái,Thanh Long,Thiên Quý,Bát Tọa,Hóa Lộc|Thái Tuế,Địa Võng
Hợi|Quan Lộc|43|5|Tràng Sinh|Nô|Phối||Hữu Bật,Thiên Quan,Văn Tinh,Thiên Hỷ,Thiếu Dương,L.Thiên Khôi|Cô Thần,Kiếp Sát,Thiên Không,Tiểu Hao,L.Kiếp Sát
Tý|Nô Bộc|53|6|Mộc Dục|Di|Huynh|Thiên Cơ Đ|Thai Phụ,Thiên Y,Phượng Các,Giải Thần,L.Hóa Quyền|Thiên Diêu H,Tang Môn,Tướng Quân,L.Thiên Khốc,L.Thiên Hư,Thiên Thương
Sửu|Thiên Di|63|7|Quan Đới|Tật|Mệnh|Phá Quân V,Tử Vi Đ|Đường Phù,Thiếu Âm,Tấu Thư|Phá Toái
Dần|Tật Ách|73|8|Lâm Quan|Tài|Phụ||Thiên Trù,Thiên Việt,Long Trì|Quan Phù,Phi Liêm,L.Bạch Hổ,Thiên Sứ
Mão|Tài Bạch|83|9|Đế Vượng|Tử|Phúc|Thiên Phủ B|Tả Phù,Đào Hoa,Nguyệt Đức,Hỷ Thần,L.Đào Hoa|Tử Phù
Thìn|Tử Tức|93|10|Suy|Phối|Điền|Thái Âm H|Văn Xương Đ,Quốc Ấn,Ân Quang,Tam Thai,L.Hóa Khoa,Hóa Khoa|Lưu Hà,Thiên Hư H,Tuế Phá,Bệnh Phù,Thiên La`;
const CHI="Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ");
const R=lapLaSo({ngay:"1911-01-01",gio:"12:30",gioi:"nam",namXem:2026,lich:"vn"}),V=laSoViet(R);let n=0,bad=0;
const eq=(l,a,b)=>{n++;if(String(a)!==String(b)){bad++;console.log("LỆCH",l,"tuvi.vn:",a,"| mình:",b)}};
for(const l of A.split("\n")){const[c,ten,lo,th,ts,dv,ln,...g]=l.split("|"),b=CHI.indexOf(c),x=V.cung[b];
 eq(c+" tên",ten,x.ten);eq(c+" hạn",lo,x.lo);eq(c+" tháng",th,V.thang.find(t=>t.b===b).m);eq(c+" tràng sinh",ts,x.ts);eq(c+" ĐV",dv,x.dv);eq(c+" LN",ln,x.ln);
 [["chính",x.chinh],["cát",x.tot],["hung",x.xau]].forEach(([k,ds],i)=>{const e=g[i]?g[i].split(",").map(s=>s.replace(/ [MVĐBH]$/,"")):[];
  e.forEach(s=>eq(`${c} ${k}`,s,ds.includes(s)?s:"thiếu"));ds.filter(s=>!e.includes(s)).forEach(s=>console.log("  thừa so với ảnh:",c,s));
  (g[i]||"").split(",").forEach(s=>{const m=/^(.*) ([MVĐBH])$/.exec(s);if(m){const t=V.text.split("\n").find(q=>q.startsWith(ten+" ("));const f=new RegExp(m[1]+"\\(([MVĐBH])\\)").exec(t);if(f||i===0)eq("sáng "+m[1],m[2],f&&f[1]);else console.log("  không ghi độ sáng:",s)}})})}
eq("Tuần","2,3",V.tuan);eq("Triệt","6,7",V.triet);eq("nạp âm","Thoa Xuyến Kim",V.napAm);eq("cục","Mộc Tam Cục",V.cuc);eq("chủ mệnh","Lộc Tồn",V.chuMenh);eq("chủ thân","Văn Xương",V.chuThan);eq("lai nhân","Tử Tức",V.laiNhan);eq("tuổi",117,R.age);eq("tháng","Kỷ Sửu",V.canThang);eq("ngày âm","2/12",R.am.ngay+"/"+R.am.thang);
eq("quan hệ","Mệnh Kim khắc Cục Mộc",V.quanHe);eq("trụ ngày","7,7",[R.tru[2].g,R.tru[2].c]);eq("trụ giờ","0,6",[R.tru[3].g,R.tru[3].c]);
eq("cân lượng","3 lượng 4 chỉ",V.canLuong.chu);eq("cân lượng lệch",false,V.canLuong.lech);
console.log("so",n,"điểm, lệch",bad);
// Bất biến trên lá số ngẫu nhiên: đủ số sao, không trùng, 12 tháng phủ 12 cung.
let hong=0,tong=null;for(let i=0;i<4000;i++){const d=new Date(Date.UTC(1900,1,1)+Math.floor(i*11.47)*864e5).toISOString().slice(0,10),v=laSoViet(lapLaSo({ngay:d,gio:`${String(i%24).padStart(2,"0")}:30`,gioi:i%2?"nam":"nu",namXem:2024+i%12,lich:"vn"})),s=v.cung.flatMap(x=>x.sao);
 tong??=s.length;if(s.length!==tong||new Set(s).size!==tong||v.cung.some(x=>!x.ts||!x.ten)||new Set(v.thang.filter(t=>!t.leap).map(t=>t.b)).size!==12||/undefined|NaN/.test(v.text))hong++}
console.log("ngẫu nhiên 4000, mỗi lá",tong,"sao, hỏng",hong);
