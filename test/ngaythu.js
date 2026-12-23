// Chọn ngày dương để thử từng ô lệch trên tuvi.vn: mọi thành phần khác đều là ô cả 3 nguồn thống nhất.
const {lunar,lapLaSo,laSoViet}=require('./load.js');
const thu=[["Năm Kỷ Sửu",2009,6,"12:30",[7,8]],["Năm Giáp Tuất",1994,6,"12:30",[5,15]],["Năm Quý Sửu",1973,6,"12:30",[5,7]],["Năm Quý Hợi",1983,6,"12:30",[6,7]],["Tháng 10",2000,10,"12:30",[8,18]],["Giờ Thìn",2000,6,"08:00",[8,9]]];
const NOW={"Năm Kỷ Sửu":8,"Năm Giáp Tuất":15,"Năm Quý Sửu":7,"Năm Quý Hợi":7,"Tháng 10":8,"Giờ Thìn":9},f=c=>`${Math.floor(c/10)} lượng ${c%10} chỉ`;
for(const[t,y,m,g,vs]of thu){for(let d=Date.UTC(y,3,1);;d+=864e5){const a=lunar(d,7),b=lunar(d,8);if(a.year===y&&a.month===m&&!a.leap&&a.day===10&&JSON.stringify(a)===JSON.stringify(b)){
 const s=new Date(d).toISOString().slice(0,10),R=lapLaSo({ngay:s,gio:g,gioi:"nam",namXem:2026,lich:"vn"}),V=laSoViet(R);
 console.log(t,"|",s.split("-").reverse().join("/"),g,"| âm",a.day+"/"+a.month,GAN(R),"| mình:",V.canLuong.chu,V.canLuong.lech,"|",vs.map(v=>`ô=${v} -> ${f(V.canLuong.chi-NOW[t]+v)}`).join("; "));break}}}
function GAN(R){return "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split(" ")[R.namAm.g]+" "+"Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ")[R.namAm.c]}
