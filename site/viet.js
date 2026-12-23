// Lá số phái Việt Nam, bố cục và quy tắc theo tuvi.vn. Dựng trên kết quả lapLaSo() của engine.js.
// Kiểm bằng test/viet.js: so từng sao với một lá số thật xuất từ tuvi.vn.
const NAP_AM = ["Hải Trung Kim","Lư Trung Hỏa","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hỏa","Giản Hạ Thủy","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc",
  "Tuyền Trung Thủy","Ốc Thượng Thổ","Tích Lịch Hỏa","Tùng Bách Mộc","Trường Lưu Thủy","Sa Trung Kim","Sơn Hạ Hỏa","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim",
  "Phúc Đăng Hỏa","Thiên Hà Thủy","Đại Trạch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thủy","Sa Trung Thổ","Thiên Thượng Hỏa","Thạch Lựu Mộc","Đại Hải Thủy"];
const TEN_CUC = {2:"Thủy Nhị Cục",3:"Mộc Tam Cục",4:"Kim Tứ Cục",5:"Thổ Ngũ Cục",6:"Hỏa Lục Cục"};
const TRANG_SINH = ["Tràng Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"];
const HANH_CHI = ["Thủy","Thổ","Mộc","Mộc","Thổ","Hỏa","Hỏa","Thổ","Kim","Kim","Thổ","Thủy"];
const NGAN = ["Mệnh","Huynh","Phối","Tử","Tài","Tật","Di","Nô","Quan","Điền","Phúc","Phụ"];
// Độ sáng phái Việt, thứ tự cung Tý -> Hợi. Dấu - là không ghi.
const SANG_VIET = {
  "Tử Vi":"BĐMBVMMĐMBVB","Liêm Trinh":"VĐVHMHVĐVHMH","Thiên Đồng":"VHMĐHĐHHMHHĐ","Vũ Khúc":"VMVĐMHVMVĐMH","Thái Dương":"HĐVVVMMĐHHHH",
  "Thiên Cơ":"ĐĐHMMVĐĐVMMH","Thiên Phủ":"MBMBVĐMĐMBVĐ","Thái Âm":"VĐHHHHHĐVMMM","Tham Lang":"HMĐHVHHMĐHVH","Cự Môn":"VHVMHHVHĐMHĐ",
  "Thiên Tướng":"VĐMHVĐVĐMHVĐ","Thiên Lương":"VĐVVMHMĐVHMH","Thất Sát":"MĐMHHVMĐMHHV","Phá Quân":"MVHHĐHMVHHĐH",
  "Đà La":"HĐHHĐHHĐHHĐH","Kình Dương":"HĐHHĐHHĐHHĐH","Linh Tinh":"HHĐĐĐĐĐHHHHH","Hỏa Tinh":"HHĐĐĐĐĐHHHHH","Văn Xương":"HĐHHĐĐHĐHHĐĐ","Văn Khúc":"HĐHHĐĐHĐHHĐĐ",
  "Địa Không":"HHĐHHĐHHĐHHĐ","Địa Kiếp":"HHĐHHĐHHĐHHĐ","Thiên Hình":"--ĐĐ----ĐĐ--","Thiên Khốc":"ĐHHHHHĐHHHHH","Thiên Hư":"ĐHHHHHĐHHHHH"};
const AM_DUONG = {"Tử Vi":"+","Liêm Trinh":"-","Thiên Đồng":"+","Vũ Khúc":"-","Thái Dương":"+","Thiên Cơ":"-","Thiên Phủ":"-","Thái Âm":"-","Tham Lang":"-","Cự Môn":"-","Thiên Tướng":"+","Thiên Lương":"+","Thất Sát":"+","Phá Quân":"-"};
const HANH_SAO = {};
for (const [h, s] of Object.entries({
  "Kim":"Vũ Khúc,Thất Sát,Văn Xương,Đà La,Kình Dương,Bạch Hổ,Tử Phù,Trực Phù,Tấu Thư,Thai Phụ,Hoa Cái,Thiên La,Địa Võng",
  "Mộc":"Thiên Cơ,Thiên Lương,Ân Quang,Bát Tọa,Đào Hoa,Đường Phù,Giải Thần,Tang Môn,Tướng Quân,Hóa Lộc",
  "Thủy":"Thiên Đồng,Thái Âm,Tham Lang,Cự Môn,Thiên Tướng,Phá Quân,Văn Khúc,Hữu Bật,Hồng Loan,Thiên Hỷ,Long Đức,Long Trì,Thiếu Âm,Thanh Long,Lực Sỹ,Bác Sỹ,Tam Thai,Thiên Y,Thiên Diêu,Thiên Khốc,Thiên Hư,Lưu Hà,Thiên Sứ,Hóa Quyền,Hóa Khoa,Hóa Kỵ",
  "Hỏa":"Liêm Trinh,Thái Dương,Thiên Khôi,Thiên Việt,Hỏa Tinh,Linh Tinh,Địa Không,Địa Kiếp,Thiên Mã,Thiên Giải,Thiên Quan,Văn Tinh,Thiếu Dương,Nguyệt Đức,Hỷ Thần,Thái Tuế,Tuế Phá,Quan Phù,Quan Phủ,Điếu Khách,Đại Hao,Tiểu Hao,Phục Binh,Phi Liêm,Thiên Hình,Kiếp Sát,Thiên Không,Phá Toái,Đẩu Quân",
  "Thổ":"Tử Vi,Thiên Phủ,Lộc Tồn,Tả Phù,Địa Giải,Thiên Phúc,Thiên Đức,Phúc Đức,Phong Cáo,Thiên Tài,Thiên Thọ,Quốc Ấn,Thiên Quý,Phượng Các,Thiên Trù,Cô Thần,Quả Tú,Bệnh Phù,Thiên Thương"})) s.split(",").forEach(x => HANH_SAO[x] = h);
// Cân lượng (xưng cốt), đơn vị chỉ. Lấy giá trị đa số của 3 nguồn: blog.udn.com/giveman/3613197, lyso.vn (t5479), fzlgo.com. Xem so-sanh-can-luong.csv.
const CAN_NAM = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 8, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 7]; // từ Giáp Tý
const CAN_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5], CAN_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
const CAN_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
// Ô các nguồn chưa thống nhất: chỉ số năm (60 hoa giáp), tháng, giờ.
const CAN_LECH = {nam: [10, 25, 49, 59], thang: [10], gio: [4]};
function canLuong(nam, thang, ngay, gio) {
  const chi = CAN_NAM[nam] + CAN_THANG[thang-1] + CAN_NGAY[ngay-1] + CAN_GIO[gio];
  return {chi, chu: `${Math.floor(chi/10)} lượng${chi % 10 ? ` ${chi % 10} chỉ` : ""}`, lech: CAN_LECH.nam.includes(nam) || CAN_LECH.thang.includes(thang) || CAN_LECH.gio.includes(gio)};
}
const hanhSao = n => HANH_SAO[n.replace(/^L\./, "")];
const KHOI_VIET_VN = KHOI_VIET.map((x, i) => i === 6 ? [6,2] : x);
const sangViet = (n, b) => { const x = SANG_VIET[n]?.[b]; return x && x !== "-" ? x : ""; };

function laSoViet(R) {
  const {laso: c, thuan, thangAn: m, gio: h, am} = R, ys = R.namAm.g, yb = R.namAm.c, d = am.ngay, menh = R.menh, dir = thuan ? 1 : -1, g = yb % 4, lt = LOC_TON[ys];
  const o = CHI.map((_, b) => ({...R.cung[b], chinh: c.stars[b].filter(s => AM_DUONG[s]), tot: [], xau: [], luu: []}));
  const T = (n, b) => o[mod(b)].tot.push(n), X = (n, b) => o[mod(b)].xau.push(n);
  const xuong = mod(10-h), khuc = mod(4+h), ta = mod(4+m-1), huu = mod(10-(m-1));
  // cát tinh
  T("Tả Phù", ta); T("Hữu Bật", huu); T("Văn Xương", xuong); T("Văn Khúc", khuc); T("Thiên Khôi", KHOI_VIET_VN[ys][0]); T("Thiên Việt", KHOI_VIET_VN[ys][1]);
  T("Lộc Tồn", lt); T("Thiên Mã", [2,11,8,5][g]);
  T("Long Trì", 4+yb); T("Phượng Các", 10-yb); T("Giải Thần", 10-yb); T("Tam Thai", ta+d-1); T("Bát Tọa", huu-(d-1)); T("Ân Quang", xuong+d-2); T("Thiên Quý", khuc-(d-2));
  T("Thai Phụ", 6+h); T("Phong Cáo", 2+h); T("Quốc Ấn", lt+8); T("Đường Phù", lt+5);
  T("Đào Hoa", [9,6,3,0][g]); T("Hồng Loan", 3-yb); T("Thiên Hỷ", 9-yb); T("Thiên Đức", 9+yb); T("Nguyệt Đức", 5+yb); T("Hoa Cái", [4,1,10,7][g]);
  T("Thiên Quan", [7,4,5,2,3,9,11,9,10,6][ys]); T("Thiên Phúc", [9,8,0,11,3,2,6,5,6,5][ys]); T("Thiên Trù", [5,6,0,5,6,8,2,6,9,10][ys]); T("Văn Tinh", lt+3);
  T("Thiên Y", 1+m-1); T("Thiên Giải", 8+m-1); T("Địa Giải", 7+m-1); T("Thiên Tài", menh+yb); T("Thiên Thọ", R.than+yb);
  // hung tinh
  X("Kình Dương", lt+1); X("Đà La", lt-1); X("Địa Không", 11-h); X("Địa Kiếp", 11+h);
  X("Hỏa Tinh", [2,3,1,9][g] + dir*h); X("Linh Tinh", [10,10,3,10][g] - dir*h);
  X("Thiên Hình", 9+m-1); X("Thiên Diêu", 1+m-1); X("Thiên Khốc", 6-yb); X("Thiên Hư", 6+yb); X("Cô Thần", [2,5,8,11][Math.floor(mod(yb+1)/3)]); X("Quả Tú", [10,1,4,7][Math.floor(mod(yb+1)/3)]);
  X("Kiếp Sát", [5,2,11,8][g]); X("Phá Toái", [5,1,9][yb%3]); X("Thiên Không", yb+1); X("Lưu Hà", [9,10,7,8,5,6,4,3,11,2][ys]); X("Đẩu Quân", yb-(m-1)+h);
  X("Thiên La", 4); X("Địa Võng", 10); X("Thiên Thương", menh-7); X("Thiên Sứ", menh-5);
  "Thái Tuế,+Thiếu Dương,Tang Môn,+Thiếu Âm,Quan Phù,Tử Phù,Tuế Phá,+Long Đức,Bạch Hổ,+Phúc Đức,Điếu Khách,Trực Phù".split(",").forEach((n, i) => n[0] === "+" ? T(n.slice(1), yb+i) : X(n, yb+i));
  "+Bác Sỹ,+Lực Sỹ,+Thanh Long,Tiểu Hao,Tướng Quân,+Tấu Thư,Phi Liêm,+Hỷ Thần,Bệnh Phù,Đại Hao,Phục Binh,Quan Phủ".split(",").forEach((n, i) => n[0] === "+" ? T(n.slice(1), lt+dir*i) : X(n, lt+dir*i));
  const ts = {2:8,5:8,3:11,4:5,6:2}[c.cuc]; TRANG_SINH.forEach((n, i) => o[mod(ts+dir*i)].ts = n);
  // tứ hóa gốc và sao lưu của năm xem
  for (const x of R.hoaGoc) (x.hoa === "Kỵ" ? X : T)("Hóa " + x.hoa, x.b);
  const ls = R.luuNien.g, lb = R.luuNien.c, XAU = /Tang Môn|Bạch Hổ|Thiên Khốc|Thiên Hư|Kình Dương|Đà La|Thái Tuế|Tuế Phá|Kiếp Sát/;
  luuStars(ls, lb).forEach((a, b) => a.forEach(n => { const v = {"L.Thiên Khôi":0,"L.Thiên Việt":1}[n]; (XAU.test(n) ? X : T)(n, v === undefined ? b : KHOI_VIET_VN[ls][v]); }));
  for (const x of R.hoaNam) (x.hoa === "Kỵ" ? X : T)("L.Hóa " + x.hoa, x.b);
  // vận: đại hạn, lưu đại hạn, tiểu hạn, tháng
  const dh = o.find(x => x.now), i = dh ? R.age - dh.lo : 0;
  const ld = !dh ? null : mod(dh.b + (i === 0 ? 0 : i === 1 ? 6 : i === 2 ? 6-dir : 6 + dir*(i-3)));
  const nam = R.male ? 1 : -1, kh = [10,7,4,1][g], tieu = mod(kh + nam*(lb-yb)), giêng = mod(tieu-(m-1)+h);
  o.forEach((x, b) => {
    x.hanhCung = (b % 2 ? "-" : "+") + HANH_CHI[b]; x.dv = dh ? NGAN[mod(dh.b-b)] : ""; x.ln = dh ? NGAN[mod(ld-b)] : "";
    x.tieu = CHI[mod(yb + nam*(b-kh))]; x.sao = [...x.chinh, ...x.tot, ...x.xau];
  });
  const thang = R.thang.map(t => ({...t, dq: t.b, b: mod(giêng+t.m-1), ten: CUNG[mod(menh-giêng-t.m+1)]}));
  const k = mod(yb-ys), i60 = [...Array(60).keys()].find(x => x%10 === ys && x%12 === yb);
  const tuan = [mod(k+10), mod(k+11)], triet = [[8,9],[6,7],[4,5],[2,3],[0,1]][ys%5], hm = NAPAM[i60 >> 1], hc = c.hanh;
  const qh = hm === hc ? "Mệnh Cục cùng hành" : SINH[hm] === hc ? `Mệnh ${hm} sinh Cục ${hc}` : SINH[hc] === hm ? `Cục ${hc} sinh Mệnh ${hm}` : KHAC[hm] === hc ? `Mệnh ${hm} khắc Cục ${hc}` : `Cục ${hc} khắc Mệnh ${hm}`;
  const chu = "Tham Lang|Cự Môn|Lộc Tồn|Văn Khúc|Liêm Trinh|Vũ Khúc|Phá Quân|Vũ Khúc|Liêm Trinh|Văn Khúc|Lộc Tồn|Cự Môn".split("|")[yb];
  const chuThan = "Hỏa Tinh|Thiên Tướng|Thiên Lương|Thiên Đồng|Văn Xương|Thiên Cơ".split("|")[yb%6];
  const V = {cung: o, thang, tuan, triet, tieu, luuDaiHan: ld, napAm: NAP_AM[i60 >> 1], cuc: TEN_CUC[c.cuc], quanHe: qh, canLuong: canLuong(i60, m, d, h), chuMenh: chu, chuThan,
    laiNhan: CUNG[mod(menh - o.findIndex((x, b) => b > 1 && x.can === ys))], canThang: `${GAN[((ys%5)*2+2+m-1)%10]} ${CHI[mod(m+1)]}`};

  // bản chữ cho AI
  const nhan = (s, b) => sangViet(s, b) ? `${s}(${sangViet(s, b)})` : s, tt = b => [tuan.includes(b) && "Tuần", triet.includes(b) && "Triệt"].filter(Boolean).join(", ");
  const hoa = st => siHuaLine(c, st), L = [R.text.slice(0, R.text.indexOf("\n=== TỬ VI"))];
  L.push(`=== TỬ VI PHÁI VIỆT NAM (năm ${GAN[ys]} ${CHI[yb]}, ${R.duong ? "Dương" : "Âm"} ${R.male ? "Nam" : "Nữ"}) ===`,
    `Bản mệnh ${V.napAm}, ${V.cuc} (${qh}). Mệnh tại ${CHI[menh]}, Thân cư ${CUNG[mod(menh-R.than)]}. Chủ mệnh ${chu}, chủ thân ${chuThan}. Lai nhân cung: ${V.laiNhan}.`,
    `Tuần tại ${tuan.map(b => CHI[b]).join("-")}, Triệt tại ${triet.map(b => CHI[b]).join("-")}. Tuổi mụ năm ${R.input.namXem}: ${R.age}. Tiểu hạn tại ${CHI[tieu]} (cung ${CUNG[mod(menh-tieu)]}).`);
  for (let j = 0; j < 12; j++) { const x = o[mod(menh-j)]; L.push(`${x.ten} (${GAN[x.can]} ${CHI[x.b]}, ${x.ts})${tt(x.b) ? ` [${tt(x.b)}]` : ""}${x.now ? " <== ĐẠI HẠN NÀY" : ""}, đại hạn ${x.lo}-${x.lo+9} | chính tinh: ${x.chinh.map(s => nhan(s, x.b)).join(", ") || "vô chính diệu"} | cát: ${x.tot.map(s => nhan(s, x.b)).join(", ") || "-"} | hung: ${x.xau.map(s => nhan(s, x.b)).join(", ") || "-"}`); }
  L.push(`Tứ Hóa gốc (${GAN[ys]}): ${hoa(ys)}`); if (dh) L.push(`Tứ Hóa đại hạn (can ${GAN[dh.can]}): ${hoa(dh.can)}`);
  L.push(`Tứ Hóa lưu niên (${GAN[ls]}): ${hoa(ls)}`, `Vận tháng năm ${R.input.namXem} (tháng ÂM LỊCH; cung tháng khởi từ tiểu hạn; trong ngoặc là cung theo cách Đẩu Quân khởi từ Thái Tuế):`);
  for (const t of thang) L.push(`Tháng ${t.m}${t.leap ? " nhuận" : ""} ${fDay(t.tu)} -> ${fDay(t.den)}: cung ${t.ten} tại ${CHI[t.b]} (Đẩu Quân: ${CUNG[mod(menh-t.dq)]} tại ${CHI[t.dq]}); Tứ Hóa can tháng: ${hoa(((ls%5)*2+2+t.m-1)%10)}`);
  V.text = L.join("\n") + "\n";
  return V;
}
if (typeof module !== "undefined") Object.assign(module.exports, {laSoViet, canLuong, lunar, CAN_LECH});
