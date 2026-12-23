// Lập lá số Tử Vi Đẩu Số và Bát Tự. Chuyển từ laso.py, kiểm bằng cách so toàn bộ phần in ra với bản Python.
// Mọi Date ở đây dùng các hàm UTC như một "đồng hồ" không múi giờ, để máy người xem không ảnh hưởng.
const GAN = "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split(" ");
const CHI = "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ");
const CUNG = ["Mệnh","Huynh Đệ","Phu Thê","Tử Tức","Tài Bạch","Tật Ách","Thiên Di","Nô Bộc","Quan Lộc","Điền Trạch","Phúc Đức","Phụ Mẫu"];
const HUA = ["Lộc","Quyền","Khoa","Kỵ"];
const SIHUA = [
  ["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"], ["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],
  ["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"], ["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],
  ["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"], ["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],
  ["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"], ["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],
  ["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"], ["Phá Quân","Cự Môn","Thái Âm","Tham Lang"]];
const BRIGHT = {
  "Tử Vi":"VVĐVMMVVĐVBM", "Thiên Cơ":"ĐVLBMHĐVLBMH", "Thái Dương":"VMVVVĐĐBKHHK", "Vũ Khúc":"ĐLMBVMĐLMBVM",
  "Thiên Đồng":"LBBMHKVBBMVK", "Liêm Trinh":"MBLHBLMBLHBL", "Thiên Phủ":"MĐMĐVMĐVMĐMM", "Thái Âm":"VHHHKKLVVMMM",
  "Tham Lang":"BLMHVMBLMHVM", "Cự Môn":"MMHVVKMMHVVK", "Thiên Tướng":"MHĐĐMĐMHĐĐMM", "Thiên Lương":"MMMHMVHĐMHMV",
  "Thất Sát":"MVMBVMMVMBVM", "Phá Quân":"ĐHVBMVĐHVBMV", "Văn Xương":"HLĐMHLĐMHLĐM", "Văn Khúc":"BVĐMHVĐMHVĐM",
  "Hỏa Tinh":"MLHĐMLHĐMLHĐ", "Linh Tinh":"MLHĐMLHĐMLHĐ", "Kình Dương":"-HM-HM-HM-HM", "Đà La":"H-MH-MH-MH-M"};
const HIDDEN = [["Quý"],["Kỷ","Quý","Tân"],["Giáp","Bính","Mậu"],["Ất"],["Mậu","Ất","Quý"],["Bính","Canh","Mậu"],["Đinh","Kỷ"],
  ["Kỷ","Đinh","Ất"],["Canh","Nhâm","Mậu"],["Tân"],["Mậu","Tân","Đinh"],["Nhâm","Giáp"]];
const NAPAM = ("Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy " +
  "Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy").split(" ");
const CUC = {"Thủy":2,"Mộc":3,"Kim":4,"Thổ":5,"Hỏa":6};
const KHOI_VIET = [[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[6,2],[3,5],[3,5]];
const LOC_TON = [2,3,5,6,5,6,8,9,11,0];
const ELEM = ["Mộc","Mộc","Hỏa","Hỏa","Thổ","Thổ","Kim","Kim","Thủy","Thủy"];
const SINH = {"Mộc":"Hỏa","Hỏa":"Thổ","Thổ":"Kim","Kim":"Thủy","Thủy":"Mộc"};
const KHAC = {"Mộc":"Thổ","Thổ":"Thủy","Thủy":"Hỏa","Hỏa":"Kim","Kim":"Mộc"};
const DAY = 86400000;

const mod = (x, n = 12) => ((x % n) + n) % n;
const p2 = n => String(n).padStart(2, "0");
const ymd = t => { const d = new Date(t); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]; };
const fDay = t => { const [y, m, d] = ymd(t); return `${p2(d)}/${p2(m)}/${y}`; };
const fIso = t => { const [y, m, d] = ymd(t); return `${y}-${p2(m)}-${p2(d)}`; };
const fTime = t => { const d = new Date(t); return `${fDay(t)} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
const floorDay = t => Math.floor(t / DAY) * DAY;

/* ---- Lịch ---- */
const jdnOf = t => Math.round(floorDay(t) / DAY) + 2440588;
const jdnYmd = (d, m, y) => jdnOf(Date.UTC(y, m - 1, d));

function newMoonDay(k, tz) {
  const T = k/1236.85, T2 = T*T, T3 = T2*T, dr = Math.PI/180, s = Math.sin;
  let jd1 = 2415020.75933 + 29.53058868*k + 0.0001178*T2 - 0.000000155*T3;
  jd1 += 0.00033*s((166.56 + 132.87*T - 0.009173*T2)*dr);
  const M = 359.2242 + 29.10535608*k - 0.0000333*T2 - 0.00000347*T3;
  const Mp = 306.0253 + 385.81691806*k + 0.0107306*T2 + 0.00001236*T3;
  const F = 21.2964 + 390.67050646*k - 0.0016528*T2 - 0.00000239*T3;
  let c = (0.1734-0.000393*T)*s(M*dr) + 0.0021*s(2*dr*M) - 0.4068*s(Mp*dr) + 0.0161*s(dr*2*Mp) - 0.0004*s(dr*3*Mp);
  c += 0.0104*s(dr*2*F) - 0.0051*s(dr*(M+Mp)) - 0.0074*s(dr*(M-Mp)) + 0.0004*s(dr*(2*F+M));
  c += -0.0004*s(dr*(2*F-M)) - 0.0006*s(dr*(2*F+Mp)) + 0.0010*s(dr*(2*F-Mp)) + 0.0005*s(dr*(2*Mp+M));
  const delta = T < -11 ? 0.001 + 0.000839*T + 0.0002261*T2 - 0.00000845*T3 - 0.000000081*T*T3 : -0.000278 + 0.000265*T + 0.000262*T2;
  return Math.trunc(jd1 + c - delta + 0.5 + tz/24);
}
function sunSector(j, tz) {
  const T = (j - 0.5 - tz/24 - 2451545)/36525, T2 = T*T, dr = Math.PI/180;
  const M = 357.52910 + 35999.05030*T - 0.0001559*T2 - 0.00000048*T*T2;
  const L0 = 280.46645 + 36000.76983*T + 0.0003032*T2;
  const DL = (1.914600 - 0.004817*T - 0.000014*T2)*Math.sin(dr*M) + (0.019993 - 0.000101*T)*Math.sin(dr*2*M) + 0.000290*Math.sin(dr*3*M);
  let L = (L0 + DL)*dr; L -= Math.PI*2*Math.floor(L/(Math.PI*2));
  return Math.trunc(L/Math.PI*6);
}
function month11(y, tz) {
  const k = Math.trunc((jdnYmd(31,12,y) - 2415021)/29.530588853), nm = newMoonDay(k, tz);
  return sunSector(nm, tz) >= 9 ? newMoonDay(k-1, tz) : nm;
}
/** Âm lịch (thuật toán Hồ Ngọc Đức): tz 7 là lịch Việt Nam, tz 8 là lịch Trung Quốc. */
function lunar(t, tz) {
  const n = jdnOf(t), year = ymd(t)[0];
  let k = Math.trunc((n - 2415021.076998695)/29.530588853), start = newMoonDay(k+1, tz);
  while (start > n) { start = newMoonDay(k, tz); k--; }
  let a11 = month11(year, tz), b11 = a11, ly;
  if (a11 >= start) { ly = year; a11 = month11(year-1, tz); } else { ly = year+1; b11 = month11(year+1, tz); }
  const day = n - start + 1, diff = Math.trunc((start - a11)/29);
  let leap = false, month = diff + 11;
  if (b11 - a11 > 365) {
    const kk = Math.trunc((a11 - 2415021.076998695)/29.530588853 + 0.5);
    let i = 1, last, arc = sunSector(newMoonDay(kk+i, tz), tz);
    do { last = arc; i++; arc = sunSector(newMoonDay(kk+i, tz), tz); } while (arc !== last && i < 14);
    const off = i - 1;
    if (diff >= off) { month = diff + 10; if (diff === off) leap = true; }
  }
  if (month > 12) month -= 12;
  if (month >= 11 && diff < 4) ly--;
  return {day, month, year: ly, leap};
}
/** Đổi ngày âm sang ngày dương "YYYY-MM-DD", hoặc null nếu năm đó không có ngày âm này. tz như lunar(). */
function solarFromLunar(day, month, year, leap, tz) {
  for (let t = Date.UTC(year, 0, 1); t <= Date.UTC(year + 1, 2, 1); t += DAY) {
    const l = lunar(t, tz);
    if (l.year === year && l.month === month && l.leap === leap && l.day === day) return fIso(t);
  }
  return null;
}
/** Tháng nhuận của một năm âm lịch, 0 nếu không có. */
function leapMonthOf(year, tz) {
  for (let t = Date.UTC(year, 0, 1); t <= Date.UTC(year + 1, 2, 1); t += 15 * DAY) {
    const l = lunar(t, tz);
    if (l.year === year && l.leap) return l.month;
  }
  return 0;
}
const lunarStr = l => `(${l.day}, ${l.month}, ${l.year}, ${l.leap ? "True" : "False"})`;
/** 12 tiết của một năm dương lịch, giờ UTC+8: [mốc, chi tháng]. */
const terms = y => TERMS[y - TERMS_FROM].split(".").map((s, i) => [Date.UTC(y, 0, 1) + s*1000, mod(i + 1)]);
/** Trụ ngày: chỉ số trong 60 hoa giáp. */
const dayGZ = t => mod(jdnOf(t) + 49, 60);

/* ---- Bát Tự ---- */
function thapThan(g, dm) {
  const i = GAN.indexOf(g), j = GAN.indexOf(dm), a = ELEM[j], b = ELEM[i], same = i%2 === j%2;
  if (a === b) return same ? "Tỷ Kiên" : "Kiếp Tài";
  if (SINH[a] === b) return same ? "Thực Thần" : "Thương Quan";
  if (KHAC[a] === b) return same ? "Thiên Tài" : "Chính Tài";
  if (KHAC[b] === a) return same ? "Thất Sát" : "Chính Quan";
  return same ? "Thiên Ấn" : "Chính Ấn";
}
function chiRel(i, j) {
  const is = (...ps) => ps.some(([x, y]) => (i === x && j === y) || (i === y && j === x)), out = [];
  if (is([0,1],[2,11],[3,10],[4,9],[5,8],[6,7])) out.push("lục hợp (mặc định không hóa)");
  if (Math.abs(i-j) === 6) out.push("lục xung");
  if (is([0,7],[1,6],[2,5],[3,4],[8,11],[9,10])) out.push("lục hại");
  if (i === j && [4,6,9,11].includes(i)) out.push("tự hình");
  if (is([0,3])) out.push("vô lễ chi hình");
  for (const [s, n] of [[[2,5,8],"vô ân chi hình"],[[1,10,7],"trì thế chi hình"]])
    if (i !== j && s.includes(i) && s.includes(j)) out.push(`${n} (một cặp, thiếu ${CHI[s.find(x => x !== i && x !== j)]})`);
  return out;
}
function fullSets(have) {
  return [[[8,0,4],"tam hợp Thủy"],[[11,3,7],"tam hợp Mộc"],[[2,6,10],"tam hợp Hỏa"],[[5,9,1],"tam hợp Kim"],
    [[2,3,4],"tam hội Mộc"],[[5,6,7],"tam hội Hỏa"],[[8,9,10],"tam hội Kim"],[[11,0,1],"tam hội Thủy"],
    [[2,5,8],"Dần-Tỵ-Thân hình"],[[1,10,7],"Sửu-Tuất-Mùi hình"]]
    .filter(([s]) => s.every(x => have.includes(x))).map(([s, n]) => `đủ ba chi ${n} (${s.map(x => CHI[x]).join("-")})`);
}
function thanSat(P) {
  const ds = P[2].g, db = P[2].c, at = b => P.filter(x => x.c === b).map(x => x.k).join(", ") || "không có";
  const out = ["Thiên Ất Quý Nhân: " + KHOI_VIET[ds].map(b => `${CHI[b]} (trụ: ${at(b)})`).join(" / ")];
  const vx = [5,6,8,9,8,9,11,0,2,3][ds];
  out.push(`Văn Xương: ${CHI[vx]} (trụ: ${at(vx)})`);
  for (const q of [P[0], P[2]]) {
    const g = q.c % 4, ma = [2,11,8,5][g], dao = [9,6,3,0][g];
    out.push(`Theo chi ${q.k} ${CHI[q.c]}: Dịch Mã ${CHI[ma]} (trụ: ${at(ma)}); Đào Hoa ${CHI[dao]} (trụ: ${at(dao)})`);
  }
  const k = mod(db - ds);
  out.push(`Không Vong (tuần của trụ ngày): ${CHI[mod(k+10)]}, ${CHI[mod(k+11)]}`);
  const [co, qua] = [[2,10],[5,1],[8,4],[11,7]][Math.floor(mod(P[0].c - 11)/3)];
  out.push(`Cô Thần ${CHI[co]} (trụ: ${at(co)}); Quả Tú ${CHI[qua]} (trụ: ${at(qua)})`);
  return out;
}

/* ---- Tử Vi ---- */
function anSao(ys, yb, month, day, hour) {
  const menh = mod(2 + month-1 - hour), than = mod(2 + month-1 + hour), dan = (ys % 5)*2 + 2;
  const pstem = CHI.map((_, b) => (dan + mod(b-2)) % 10);
  let six = 0; while (six%10 !== pstem[menh] || six%12 !== menh) six++;
  const hanh = NAPAM[six >> 1], cuc = CUC[hanh], q = Math.ceil(day/cuc), diff = q*cuc - day;
  const zw = mod(2 + q - 1 + (diff % 2 === 0 ? diff : -diff)), tf = mod(4 - zw);
  const stars = CHI.map(() => []), put = (n, b) => stars[mod(b)].push(n);
  for (const [n, o] of [["Tử Vi",0],["Thiên Cơ",-1],["Thái Dương",-3],["Vũ Khúc",-4],["Thiên Đồng",-5],["Liêm Trinh",-8]]) put(n, zw+o);
  for (const [n, o] of [["Thiên Phủ",0],["Thái Âm",1],["Tham Lang",2],["Cự Môn",3],["Thiên Tướng",4],["Thiên Lương",5],["Thất Sát",6],["Phá Quân",10]]) put(n, tf+o);
  put("Văn Xương", 10-hour); put("Văn Khúc", 4+hour); put("Tả Phù", 4+month-1); put("Hữu Bật", 10-(month-1));
  put("Thiên Khôi", KHOI_VIET[ys][0]); put("Thiên Việt", KHOI_VIET[ys][1]);
  const lt = LOC_TON[ys]; put("Lộc Tồn", lt); put("Kình Dương", lt+1); put("Đà La", lt-1);
  const g = yb % 4;
  put("Hỏa Tinh", [2,3,1,9][g] + hour); put("Linh Tinh", [10,10,3,10][g] + hour);
  put("Địa Không", 11-hour); put("Địa Kiếp", 11+hour); put("Thiên Mã", [2,11,8,5][g]);
  put("Đào Hoa", [9,6,3,0][g]); put("Hồng Loan", 3-yb); put("Thiên Hỷ", 9-yb);
  put("Thiên Hình", 9+month-1); put("Thiên Diêu", 1+month-1);
  return {menh, than, pstem, hanh, cuc, stars};
}
const posOf = (c, star) => c.stars.findIndex(s => s.includes(star));
const brightOf = (n, b) => { const x = BRIGHT[n]?.[mod(b-2)]; return x && x !== "-" ? x : ""; };
const starLabel = (n, b) => brightOf(n, b) ? `${n}(${brightOf(n, b)})` : n;
const siHua = (c, stem) => SIHUA[stem].map((s, i) => ({hoa: HUA[i], sao: s, b: posOf(c, s)}));
const siHuaLine = (c, stem) => siHua(c, stem).map(x => `Hóa ${x.hoa} ${x.sao} -> ${CHI[x.b]} (${CUNG[mod(c.menh-x.b)]})`).join("; ");
function luuStars(ys, yb) {
  const g = yb % 4, lt = LOC_TON[ys], res = CHI.map(() => []);
  for (const [n, b] of [["L.Thái Tuế",yb],["L.Tang Môn",yb+2],["L.Tuế Phá",yb+6],["L.Bạch Hổ",yb+8],["L.Thiên Khốc",6-yb],["L.Thiên Hư",6+yb],
    ["L.Lộc Tồn",lt],["L.Kình Dương",lt+1],["L.Đà La",lt-1],["L.Thiên Khôi",KHOI_VIET[ys][0]],["L.Thiên Việt",KHOI_VIET[ys][1]],
    ["L.Văn Xương",[5,6,8,9,8,9,11,0,2,3][ys]],["L.Văn Khúc",[9,8,6,5,6,5,3,2,0,11][ys]],
    ["L.Thiên Mã",[2,11,8,5][g]],["L.Đào Hoa",[9,6,3,0][g]],["L.Kiếp Sát",[5,2,11,8][g]],["L.Hồng Loan",3-yb]]) res[mod(b)].push(n);
  return res;
}

/** Lập lá số. a: {ngay:"YYYY-MM-DD", gio:"HH:MM", gioi:"nam"|"nu", tz, namXem, lich:"tq"|"vn", tyMuon, nhuan}.
 *  Trả về dữ liệu để vẽ, kèm text: bản in giống hệt laso.py, dùng làm đầu vào cho AI. */
function lapLaSo(a) {
  a = {tz: 7, tzXem: 7, lich: "tq", tyMuon: "sang-ngay", nhuan: "chia15", ...a};
  const L = [], say = s => L.push(s), H = 3600000;
  const birth = Date.parse(`${a.ngay}T${a.gio}:00Z`), bd = new Date(birth), hh = bd.getUTCHours(), mi = bd.getUTCMinutes();
  const hour = Math.floor((hh + 1)/2) % 12, late = hh === 23, civil = floorDay(birth), byear = bd.getUTCFullYear();
  const eff = late && a.tyMuon === "sang-ngay" ? civil + DAY : civil, male = a.gioi === "nam", ltz = a.lich === "tq" ? 8 : 7;
  const {day: ld, month: lm, year: ly, leap} = lunar(eff, ltz), warn = [];
  const cn = lunarStr(lunar(eff, 8)), vn = lunarStr(lunar(eff, 7));
  if (cn !== vn) warn.push(`ÂM LỊCH LỆCH: Trung Quốc ${cn}, Việt Nam ${vn} (ngày, tháng, năm, nhuận). Đang dùng '${a.lich}'. Phải hỏi người dùng và nên chạy cả hai.`);
  if (byear < 1976) warn.push("Sinh trước 1976: múi giờ ở Việt Nam thay đổi theo vùng và thời kỳ. Xác nhận --tz (7 hoặc 8).");
  if (hh % 2 === 1 && mi <= 15 || hh % 2 === 0 && mi >= 45) warn.push("Giờ sinh sát ranh giờ (trong 15 phút). Chạy cả hai canh giờ và so với đời thật.");
  if (late) warn.push(`Sinh giờ Tý muộn (23h-24h): đang dùng quy ước '${a.tyMuon}'. Quy ước khác đổi trụ ngày và ngày âm.`);
  if (ld === 1 || ld >= 29) warn.push("Sinh sát ngày sóc: kiểm lại ngày âm.");
  let month = lm;
  if (leap) {
    if (a.nhuan === "thang-sau" || (a.nhuan === "chia15" && ld > 15)) month = lm % 12 + 1;
    warn.push(`Sinh tháng nhuận ${lm}: quy ước '${a.nhuan}', an sao theo tháng ${month}. Đổi quy ước sẽ đổi cung Mệnh.`);
  }

  // Bát Tự
  const bj = birth + (8 - a.tz)*H, bjy = ymd(bj)[0], allt = [bjy-1, bjy, bjy+1].flatMap(terms);
  let idx = 0; allt.forEach(([t], i) => { if (t <= bj) idx = i; });
  const [termT, mb] = allt[idx], nextT = allt[idx+1][0];
  if (Math.min(bj - termT, nextT - bj) < 2*H) warn.push("Sinh cách giờ giao tiết dưới 2 giờ: trụ tháng phụ thuộc độ chính xác của giờ sinh và múi giờ.");
  const by = bj >= terms(bjy)[1][0] ? bjy : bjy - 1, bys = mod(by-4, 10), byb = mod(by-4);
  const ms = ((bys % 5)*2 + 2 + mod(mb-2)) % 10, dg = dayGZ(eff);
  const hs = ((dayGZ(late ? civil + DAY : civil) % 10) % 5 * 2 + hour) % 10;
  const P = [["năm",bys,byb],["tháng",ms,mb],["ngày",dg%10,dg%12],["giờ",hs,hour]].map(([k,g,c]) => ({k,g,c})), dm = GAN[P[2].g];
  for (const x of P) { x.than = x.k === "ngày" ? "NHẬT CHỦ" : thapThan(GAN[x.g], dm); x.tang = HIDDEN[x.c].map(h => ({can: h, than: thapThan(h, dm)})); }

  say("=== DỮ LIỆU ===");
  say(`Dương lịch ${fTime(birth)}, UTC${a.tz >= 0 ? "+" : ""}${a.tz}, ${a.gioi} | Âm lịch (${a.lich}): ngày ${ld} tháng ${lm}${leap ? " nhuận" : ""} năm ${ly}`);
  warn.forEach(w => say("CẢNH BÁO: " + w));
  say(`\n=== BÁT TỰ (Nhật can ${dm} ${ELEM[P[2].g]}) ===`);
  for (const x of P) say(`Trụ ${x.k.padEnd(5)} ${GAN[x.g].padEnd(5)} ${CHI[x.c].padEnd(4)} | can: ${x.than.padEnd(11)} | tàng: ${x.tang.map(h => `${h.can} (${h.than})`).join(", ")}`);
  for (let i = 0; i < 4; i++) for (let j = i+1; j < 4; j++) {
    const r = chiRel(P[i].c, P[j].c);
    if (r.length) say(`Quan hệ ${P[i].k}-${P[j].k}: ${r.join("; ")}`);
    if (Math.abs(P[i].g - P[j].g) === 5) say(`Hợp can ${P[i].k}-${P[j].k} (mặc định không hóa)`);
  }
  fullSets(P.map(x => x.c)).forEach(say);
  say("Thần sát:"); thanSat(P).forEach(s => say("  " + s));

  const fwd = (bys % 2 === 0) === male, startAge = (fwd ? nextT - bj : bj - termT)/DAY/3, start = birth + startAge*365.2425*DAY;
  say(`\nĐại vận (${fwd ? "thuận" : "nghịch"}): khởi vận sau ${startAge.toFixed(3)} năm; sai số vài ngày tùy quy ước`);
  const Y = a.namXem, mid = Date.UTC(Y, 6, 1), daiVan = [];
  for (let i = 1; i < 10; i++) {
    const s = floorDay(start + (i-1)*3652.425*DAY), e = floorDay(start + i*3652.425*DAY), k = fwd ? i : -i;
    const v = {g: mod(ms+k, 10), c: mod(mb+k), tu: s, den: e, now: s <= mid && mid < e}; v.than = thapThan(GAN[v.g], dm); daiVan.push(v);
    say(`  ${GAN[v.g]} ${CHI[v.c]} (${v.than}): ${fIso(s)} -> ${fIso(e)}${v.now ? "  <== năm xem" : ""}`);
  }
  const cur = daiVan.find(v => v.now), ys = mod(Y-4, 10), yb = mod(Y-4);
  say(`\n--- Lưu niên và lưu nguyệt Bát Tự ${Y} (${GAN[ys]} ${CHI[yb]}, can là ${thapThan(GAN[ys], dm)}) ---`);
  const rels = c => [...P, ...(cur ? [{k: "đại vận", c: cur.c}] : [])].map(x => [x, chiRel(c, x.c)]).filter(([, r]) => r.length)
    .map(([x, r]) => `${x.k} ${CHI[x.c]}: ${r.join(", ")}`).join("; ") || "-";
  say(`Lưu niên ${CHI[yb]} với gốc và đại vận: ${rels(yb)}`);
  const seq = [...terms(Y).filter(t => t[1] !== 1), ...terms(Y+1).filter(t => t[1] === 1 || t[1] === 2)], shift = (a.tzXem - 8)*H;
  for (let n = 0; n < 12; n++) {
    const [t0, b] = seq[n], g = GAN[((ys % 5)*2 + 2 + n) % 10];
    say(`  ${g} ${CHI[b].padEnd(4)} ${fTime(t0+shift)} -> ${fTime(seq[n+1][0]+shift)} | can: ${thapThan(g, dm)} | chi: ${rels(b)}`);
  }

  // Tử Vi
  const tys = mod(ly-4, 10), tyb = mod(ly-4), c = anSao(tys, tyb, month, ld, hour), menh = c.menh;
  const duong = tys % 2 === 0, thuan = duong === male, age = Y - ly + 1;
  say(`\n=== TỬ VI (năm ${GAN[tys]} ${CHI[tyb]}, ${duong ? "Dương" : "Âm"} ${male ? "Nam" : "Nữ"}) ===`);
  say(`Mệnh tại ${CHI[menh]}, Thân tại ${CHI[c.than]} (cung ${CUNG[mod(menh-c.than)]}). Cục: ${c.hanh} ${c.cuc}`);
  const chu = "Tham Lang|Cự Môn|Lộc Tồn|Văn Khúc|Liêm Trinh|Vũ Khúc|Phá Quân|Vũ Khúc|Liêm Trinh|Văn Khúc|Lộc Tồn|Cự Môn".split("|");
  const thanChu = "Hỏa Tinh|Thiên Tướng|Thiên Lương|Thiên Đồng|Văn Xương|Thiên Cơ".split("|");
  say(`Mệnh chủ: ${chu[menh]} (theo chi cung Mệnh) hoặc ${chu[tyb]} (theo chi năm); Thân chủ: ${thanChu[tyb % 6]}`);
  const luu = luuStars(ys, yb), cung = CHI.map((_, b) => {
    const step = thuan ? mod(b-menh) : mod(menh-b), lo = c.cuc + 10*step;
    return {b, can: c.pstem[b], ten: CUNG[mod(menh-b)], lo, now: lo <= age && age <= lo+9, sao: c.stars[b], luu: luu[b], than: b === c.than};
  });
  for (let k = 0; k < 12; k++) {
    const x = cung[mod(menh-k)];
    say(`${x.ten.padEnd(12)} ${GAN[x.can]} ${CHI[x.b].padEnd(5)} | đại hạn ${String(x.lo).padStart(3)}-${String(x.lo+9).padStart(3)}${x.now ? " <==" : ""} | ${x.sao.map(s => starLabel(s, x.b)).join(", ") || "(trống)"}${x.luu.length ? " || " + x.luu.join(", ") : ""}`);
  }
  const dh = cung.find(x => x.now);
  say(`\nTứ Hóa gốc (${GAN[tys]}): ${siHuaLine(c, tys)}`);
  if (dh) say(`Tứ Hóa đại hạn (cung ${CHI[dh.b]}, can ${GAN[dh.can]}, tuổi mụ ${age}): ${siHuaLine(c, dh.can)}`);
  say(`Tứ Hóa lưu niên ${Y} (${GAN[ys]}): ${siHuaLine(c, ys)}`);
  say(`Lưu niên Mệnh (Thái Tuế): ${CHI[yb]} (cung gốc ${CUNG[mod(menh-yb)]})`);

  const dau = mod(yb - (month-1) + hour), segs = [];
  say(`\n--- Lưu nguyệt ${Y} (âm lịch ${a.lich}). (A) Đẩu Quân là khung chính; (B), (C) để thử độ nhạy ---`);
  for (let d = Date.UTC(Y, 0, 15); d <= Date.UTC(Y+1, 2, 1); d += DAY) {
    const x = lunar(d, ltz), last = segs.at(-1);
    if (x.year !== Y) continue;
    if (last && last.m === x.month && last.leap === x.leap) last.den = d; else segs.push({m: x.month, leap: x.leap, tu: d, den: d});
  }
  const hoaAt = stem => siHua(c, stem).map(x => `${x.hoa}@${CHI[x.b]}`).join(", ");
  for (const s of segs) {
    const mst = ((ys % 5)*2 + 2 + s.m-1) % 10; s.b = mod(dau+s.m-1); s.ten = CUNG[mod(menh-s.b)];
    say(`Tháng ${String(s.m).padStart(2)}${s.leap ? "n" : " "} ${fDay(s.tu)} -> ${fDay(s.den)} | (A) Mệnh tháng ${CHI[s.b]}=${s.ten} | (B) ${CHI[mod(yb+s.m-1)]} | (C) ${CHI[mod(2+s.m-1)]}`);
    say(`     Hóa theo can cung ${GAN[c.pstem[s.b]]}: ${hoaAt(c.pstem[s.b])}`);
    say(`     Hóa theo can tháng ${GAN[mst]}: ${hoaAt(mst)}`);
  }
  return {input: a, birth, warn, am: {ngay: ld, thang: lm, nhuan: leap, nam: ly}, namAm: {g: tys, c: tyb}, gio: hour, duong, male, age, tru: P, daiVan,
    menh, than: c.than, cuc: `${c.hanh} ${c.cuc}`, hanhNam: NAPAM[[...Array(60).keys()].find(i => i%10 === tys && i%12 === tyb) >> 1],
    laso: c, thangAn: month, thuan, cung, thang: segs, hoaGoc: siHua(c, tys), hoaNam: siHua(c, ys), luuNien: {g: ys, c: yb}, lechLich: cn !== vn, text: L.join("\n") + "\n"};
}
if (typeof module !== "undefined") module.exports = {lapLaSo, solarFromLunar, leapMonthOf};
