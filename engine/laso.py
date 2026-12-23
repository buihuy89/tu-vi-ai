# -*- coding: utf-8 -*-
"""Lập lá số Tử Vi Đẩu Số (Trung Hoa) và Bát Tự Tử Bình cho một người bất kỳ.
Cần: pip install sxtwl
Ví dụ: python laso.py --ngay 1990-01-31 --gio 23:30 --gioi nu --nam-xem 2027
"""
import argparse, datetime as dt, math, functools
import sxtwl

GAN = "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split()
CHI = "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split()
CUNG = ["Mệnh","Huynh Đệ","Phu Thê","Tử Tức","Tài Bạch","Tật Ách",
        "Thiên Di","Nô Bộc","Quan Lộc","Điền Trạch","Phúc Đức","Phụ Mẫu"]
HUA = ["Lộc","Quyền","Khoa","Kỵ"]
SIHUA = {
 "Giáp":["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"], "Ất":["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],
 "Bính":["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"], "Đinh":["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],
 "Mậu":["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"], "Kỷ":["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],
 "Canh":["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"], "Tân":["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],
 "Nhâm":["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"], "Quý":["Phá Quân","Cự Môn","Thái Âm","Tham Lang"]}
# Độ sáng theo bảng iztro 2.7.1, thứ tự cung Dần -> Sửu. M miếu, V vượng, Đ đắc, L lợi, B bình, K không đắc, H hãm
BRIGHT = {
 "Tử Vi":"VVĐVMMVVĐVBM", "Thiên Cơ":"ĐVLBMHĐVLBMH", "Thái Dương":"VMVVVĐĐBKHHK",
 "Vũ Khúc":"ĐLMBVMĐLMBVM", "Thiên Đồng":"LBBMHKVBBMVK", "Liêm Trinh":"MBLHBLMBLHBL",
 "Thiên Phủ":"MĐMĐVMĐVMĐMM", "Thái Âm":"VHHHKKLVVMMM", "Tham Lang":"BLMHVMBLMHVM",
 "Cự Môn":"MMHVVKMMHVVK", "Thiên Tướng":"MHĐĐMĐMHĐĐMM", "Thiên Lương":"MMMHMVHĐMHMV",
 "Thất Sát":"MVMBVMMVMBVM", "Phá Quân":"ĐHVBMVĐHVBMV",
 "Văn Xương":"HLĐMHLĐMHLĐM", "Văn Khúc":"BVĐMHVĐMHVĐM",
 "Hỏa Tinh":"MLHĐMLHĐMLHĐ", "Linh Tinh":"MLHĐMLHĐMLHĐ",
 "Kình Dương":"-HM-HM-HM-HM", "Đà La":"H-MH-MH-MH-M"}
HIDDEN = {"Tý":["Quý"],"Sửu":["Kỷ","Quý","Tân"],"Dần":["Giáp","Bính","Mậu"],"Mão":["Ất"],
 "Thìn":["Mậu","Ất","Quý"],"Tỵ":["Bính","Canh","Mậu"],"Ngọ":["Đinh","Kỷ"],"Mùi":["Kỷ","Đinh","Ất"],
 "Thân":["Canh","Nhâm","Mậu"],"Dậu":["Tân"],"Tuất":["Mậu","Tân","Đinh"],"Hợi":["Nhâm","Giáp"]}
# Nạp âm: hành của từng cặp trong 60 hoa giáp (Giáp Tý/Ất Sửu, Bính Dần/Đinh Mão, ...)
NAPAM = ("Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy "
         "Kim Hỏa Mộc Thổ Kim Hỏa Thủy Thổ Kim Mộc Thủy Thổ Hỏa Mộc Thủy").split()
CUC = {"Thủy":2,"Mộc":3,"Kim":4,"Thổ":5,"Hỏa":6}
KHOI_VIET = [(1,7),(0,8),(11,9),(11,9),(1,7),(0,8),(1,7),(6,2),(3,5),(3,5)]
LOC_TON = [2,3,5,6,5,6,8,9,11,0]

def mod(x): return x % 12

# ---------------------------------------------------------------- LỊCH
def jdn(d, m, y):
    a = (14 - m) // 12; y2 = y + 4800 - a; m2 = m + 12*a - 3
    return d + (153*m2 + 2)//5 + 365*y2 + y2//4 - y2//100 + y2//400 - 32045

def new_moon_day(k, tz):
    T = k/1236.85; T2 = T*T; T3 = T2*T; dr = math.pi/180
    jd1 = 2415020.75933 + 29.53058868*k + 0.0001178*T2 - 0.000000155*T3
    jd1 += 0.00033*math.sin((166.56 + 132.87*T - 0.009173*T2)*dr)
    M = 359.2242 + 29.10535608*k - 0.0000333*T2 - 0.00000347*T3
    Mp = 306.0253 + 385.81691806*k + 0.0107306*T2 + 0.00001236*T3
    F = 21.2964 + 390.67050646*k - 0.0016528*T2 - 0.00000239*T3
    s = math.sin
    c = (0.1734-0.000393*T)*s(M*dr) + 0.0021*s(2*dr*M) - 0.4068*s(Mp*dr) + 0.0161*s(dr*2*Mp) - 0.0004*s(dr*3*Mp)
    c += 0.0104*s(dr*2*F) - 0.0051*s(dr*(M+Mp)) - 0.0074*s(dr*(M-Mp)) + 0.0004*s(dr*(2*F+M))
    c += -0.0004*s(dr*(2*F-M)) - 0.0006*s(dr*(2*F+Mp)) + 0.0010*s(dr*(2*F-Mp)) + 0.0005*s(dr*(2*Mp+M))
    delta = (0.001 + 0.000839*T + 0.0002261*T2 - 0.00000845*T3 - 0.000000081*T*T3) if T < -11 else \
            (-0.000278 + 0.000265*T + 0.000262*T2)
    return int(jd1 + c - delta + 0.5 + tz/24)

def sun_sector(j, tz):
    T = (j - 0.5 - tz/24 - 2451545.0)/36525; T2 = T*T; dr = math.pi/180
    M = 357.52910 + 35999.05030*T - 0.0001559*T2 - 0.00000048*T*T2
    L0 = 280.46645 + 36000.76983*T + 0.0003032*T2
    DL = (1.914600 - 0.004817*T - 0.000014*T2)*math.sin(dr*M)
    DL += (0.019993 - 0.000101*T)*math.sin(dr*2*M) + 0.000290*math.sin(dr*3*M)
    L = (L0 + DL)*dr; L -= math.pi*2*math.floor(L/(math.pi*2))
    return int(L/math.pi*6)

def month11(y, tz):
    k = int((jdn(31,12,y) - 2415021)/29.530588853); nm = new_moon_day(k, tz)
    return new_moon_day(k-1, tz) if sun_sector(nm, tz) >= 9 else nm

def lunar_vn(d, tz=7):
    """Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức). Trả về (ngày, tháng, năm, nhuận)."""
    n = jdn(d.day, d.month, d.year); k = int((n - 2415021.076998695)/29.530588853)
    start = new_moon_day(k+1, tz)
    while start > n: start = new_moon_day(k, tz); k -= 1
    a11 = month11(d.year, tz); b11 = a11
    if a11 >= start: ly = d.year; a11 = month11(d.year-1, tz)
    else: ly = d.year+1; b11 = month11(d.year+1, tz)
    day = n - start + 1; diff = int((start - a11)/29); leap = False; month = diff + 11
    if b11 - a11 > 365:
        kk = int((a11 - 2415021.076998695)/29.530588853 + 0.5); i = 1
        arc = sun_sector(new_moon_day(kk+i, tz), tz)
        while True:
            last = arc; i += 1; arc = sun_sector(new_moon_day(kk+i, tz), tz)
            if not (arc != last and i < 14): break
        off = i - 1
        if diff >= off:
            month = diff + 10
            if diff == off: leap = True
    if month > 12: month -= 12
    if month >= 11 and diff < 4: ly -= 1
    return day, month, ly, leap

def lunar_cn(d):
    s = sxtwl.fromSolar(d.year, d.month, d.day)
    return s.getLunarDay(), s.getLunarMonth(), s.getLunarYear(), bool(s.isLunarLeap())

@functools.lru_cache(maxsize=None)
def terms(year):
    """12 tiết (mốc đổi tháng Bát Tự) của một năm dương lịch, giờ UTC+8: [(datetime, chi tháng)]."""
    out = []; d = dt.date(year,1,1)
    while d.year == year:
        s = sxtwl.fromSolar(d.year, d.month, d.day)
        if s.hasJieQi() and s.getJieQi() % 2 == 1:
            t = sxtwl.JD2DD(s.getJieQiJD())
            out.append((dt.datetime(int(t.Y),int(t.M),int(t.D),int(t.h),int(t.m),int(t.s)), mod((s.getJieQi()-1)//2 + 1)))
        d += dt.timedelta(days=1)
    return out

# ---------------------------------------------------------------- BÁT TỰ
ELEM = ["Mộc","Mộc","Hỏa","Hỏa","Thổ","Thổ","Kim","Kim","Thủy","Thủy"]
SINH = {"Mộc":"Hỏa","Hỏa":"Thổ","Thổ":"Kim","Kim":"Thủy","Thủy":"Mộc"}
KHAC = {"Mộc":"Thổ","Thổ":"Thủy","Thủy":"Hỏa","Hỏa":"Kim","Kim":"Mộc"}

def thap_than(g, dm):
    i, j = GAN.index(g), GAN.index(dm); a, b = ELEM[j], ELEM[i]; same = i%2 == j%2
    if a == b: return "Tỷ Kiên" if same else "Kiếp Tài"
    if SINH[a] == b: return "Thực Thần" if same else "Thương Quan"
    if KHAC[a] == b: return "Thiên Tài" if same else "Chính Tài"
    if KHAC[b] == a: return "Thất Sát" if same else "Chính Quan"
    return "Thiên Ấn" if same else "Chính Ấn"

def chi_rel(a, b):
    i, j = CHI.index(a), CHI.index(b); p = {i,j}; out = []
    if p in [{0,1},{2,11},{3,10},{4,9},{5,8},{6,7}]: out.append("lục hợp (mặc định không hóa)")
    if abs(i-j) == 6: out.append("lục xung")
    if p in [{0,7},{1,6},{2,5},{3,4},{8,11},{9,10}]: out.append("lục hại")
    if i == j and i in (4,6,9,11): out.append("tự hình")
    if p == {0,3}: out.append("vô lễ chi hình")
    for s, n in (({2,5,8},"vô ân chi hình"), ({1,10,7},"trì thế chi hình")):
        if i != j and p <= s: out.append("%s (một cặp, thiếu %s)" % (n, CHI[(s-p).pop()]))
    return out

def full_sets(branches):
    have = {CHI.index(x) for x in branches}; out = []
    for s, n in (((8,0,4),"tam hợp Thủy"),((11,3,7),"tam hợp Mộc"),((2,6,10),"tam hợp Hỏa"),((5,9,1),"tam hợp Kim"),
                 ((2,3,4),"tam hội Mộc"),((5,6,7),"tam hội Hỏa"),((8,9,10),"tam hội Kim"),((11,0,1),"tam hội Thủy"),
                 ((2,5,8),"Dần-Tỵ-Thân hình"),((1,10,7),"Sửu-Tuất-Mùi hình")):
        if set(s) <= have: out.append("đủ ba chi %s (%s)" % (n, "-".join(CHI[x] for x in s)))
    return out

def than_sat(p):
    """p: dict trụ -> (can, chi). Trả về các thần sát chính và trụ mang chúng."""
    ds, db = GAN.index(p["ngày"][0]), CHI.index(p["ngày"][1])
    at = lambda b: ", ".join(k for k,v in p.items() if v[1] == CHI[b]) or "không có"
    out = ["Thiên Ất Quý Nhân: " + " / ".join("%s (trụ: %s)" % (CHI[b], at(b)) for b in KHOI_VIET[ds])]
    vx = [5,6,8,9,8,9,11,0,2,3][ds]
    out.append("Văn Xương: %s (trụ: %s)" % (CHI[vx], at(vx)))
    for lab in ("năm","ngày"):
        b = CHI.index(p[lab][1]); g = b % 4   # 0: Thân-Tý-Thìn, 1: Tỵ-Dậu-Sửu, 2: Dần-Ngọ-Tuất, 3: Hợi-Mão-Mùi
        ma, dao = [2,11,8,5][g], [9,6,3,0][g]
        out.append("Theo chi %s %s: Dịch Mã %s (trụ: %s); Đào Hoa %s (trụ: %s)" % (lab, CHI[b], CHI[ma], at(ma), CHI[dao], at(dao)))
    k = mod(db - ds)
    out.append("Không Vong (tuần của trụ ngày): %s, %s" % (CHI[mod(k+10)], CHI[mod(k+11)]))
    group = mod(CHI.index(p["năm"][1]) - 11) // 3   # Hợi-Tý-Sửu, Dần-Mão-Thìn, Tỵ-Ngọ-Mùi, Thân-Dậu-Tuất
    co, qua = [(2,10),(5,1),(8,4),(11,7)][group]
    out.append("Cô Thần %s (trụ: %s); Quả Tú %s (trụ: %s)" % (CHI[co], at(co), CHI[qua], at(qua)))
    return out

# ---------------------------------------------------------------- TỬ VI
def an_sao(ys, yb, month, day, hour):
    """ys, yb: chỉ số can/chi năm ÂM LỊCH; month, day: âm lịch; hour: chỉ số chi giờ."""
    menh = mod(2 + month-1 - hour); than = mod(2 + month-1 + hour)
    dan_stem = (ys % 5)*2 + 2
    pstem = [(dan_stem + mod(b-2)) % 10 for b in range(12)]
    six = next(i for i in range(60) if i%10 == pstem[menh] and i%12 == menh)
    hanh = NAPAM[six//2]; cuc = CUC[hanh]
    q = -(-day // cuc); diff = q*cuc - day
    zw = mod(2 + q - 1 + (diff if diff % 2 == 0 else -diff)); tf = mod(4 - zw)
    stars = [[] for _ in range(12)]
    def put(name, b): stars[mod(b)].append(name)
    for n, o in (("Tử Vi",0),("Thiên Cơ",-1),("Thái Dương",-3),("Vũ Khúc",-4),("Thiên Đồng",-5),("Liêm Trinh",-8)): put(n, zw+o)
    for n, o in (("Thiên Phủ",0),("Thái Âm",1),("Tham Lang",2),("Cự Môn",3),("Thiên Tướng",4),("Thiên Lương",5),("Thất Sát",6),("Phá Quân",10)): put(n, tf+o)
    put("Văn Xương", 10-hour); put("Văn Khúc", 4+hour); put("Tả Phù", 4+month-1); put("Hữu Bật", 10-(month-1))
    put("Thiên Khôi", KHOI_VIET[ys][0]); put("Thiên Việt", KHOI_VIET[ys][1])
    lt = LOC_TON[ys]; put("Lộc Tồn", lt); put("Kình Dương", lt+1); put("Đà La", lt-1)
    g = yb % 4
    put("Hỏa Tinh", [2,3,1,9][g] + hour); put("Linh Tinh", [10,10,3,10][g] + hour)
    put("Địa Không", 11-hour); put("Địa Kiếp", 11+hour)
    put("Thiên Mã", [2,11,8,5][g])
    put("Đào Hoa", [9,6,3,0][g]); put("Hồng Loan", 3-yb); put("Thiên Hỷ", 9-yb)
    put("Thiên Hình", 9+month-1); put("Thiên Diêu", 1+month-1)
    return {"menh":menh, "than":than, "pstem":pstem, "hanh":hanh, "cuc":cuc, "stars":stars}

def pos_of(chart, star):
    return next(b for b in range(12) if star in chart["stars"][b])

def star_label(name, b):
    return "%s(%s)" % (name, BRIGHT[name][mod(b-2)]) if name in BRIGHT and BRIGHT[name][mod(b-2)] != "-" else name

def sihua_line(chart, stem):
    out = []
    for h, s in zip(HUA, SIHUA[stem]):
        b = pos_of(chart, s)
        out.append("Hóa %s %s -> %s (%s)" % (h, s, CHI[b], CUNG[mod(chart["menh"]-b)]))
    return "; ".join(out)

def luu_stars(ys, yb):
    g = yb % 4; lt = LOC_TON[ys]
    items = [("L.Thái Tuế",yb),("L.Tang Môn",yb+2),("L.Tuế Phá",yb+6),("L.Bạch Hổ",yb+8),("L.Thiên Khốc",6-yb),("L.Thiên Hư",6+yb),
             ("L.Lộc Tồn",lt),("L.Kình Dương",lt+1),("L.Đà La",lt-1),("L.Thiên Khôi",KHOI_VIET[ys][0]),("L.Thiên Việt",KHOI_VIET[ys][1]),
             ("L.Văn Xương",[5,6,8,9,8,9,11,0,2,3][ys]),("L.Văn Khúc",[9,8,6,5,6,5,3,2,0,11][ys]),
             ("L.Thiên Mã",[2,11,8,5][g]),("L.Đào Hoa",[9,6,3,0][g]),("L.Kiếp Sát",[5,2,11,8][g]),("L.Hồng Loan",3-yb)]
    res = {}
    for n, b in items: res.setdefault(mod(b), []).append(n)
    return res

# ---------------------------------------------------------------- IN KẾT QUẢ
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ngay", required=True, help="ngày sinh dương lịch YYYY-MM-DD")
    ap.add_argument("--gio", required=True, help="giờ sinh HH:MM theo đồng hồ nơi sinh")
    ap.add_argument("--gioi", required=True, choices=["nam","nu"])
    ap.add_argument("--tz", type=float, default=7, help="múi giờ nơi sinh, mặc định +7")
    ap.add_argument("--tz-xem", type=float, default=7, help="múi giờ để in các mốc vận")
    ap.add_argument("--nam-xem", type=int, default=dt.date.today().year)
    ap.add_argument("--lich", choices=["tq","vn"], default="tq", help="âm lịch Trung Quốc (mặc định) hoặc Việt Nam")
    ap.add_argument("--ty-muon", choices=["sang-ngay","giu-ngay"], default="sang-ngay", help="quy ước cho 23h-24h")
    ap.add_argument("--nhuan", choices=["chia15","thang-do","thang-sau"], default="chia15")
    a = ap.parse_args()

    birth = dt.datetime.fromisoformat(a.ngay + "T" + a.gio)
    hour = ((birth.hour + 1)//2) % 12
    late = birth.hour == 23
    civil = birth.date()
    eff = civil + dt.timedelta(days=1) if late and a.ty_muon == "sang-ngay" else civil
    male = a.gioi == "nam"
    lunar = lunar_cn if a.lich == "tq" else (lambda d: lunar_vn(d, 7))
    ld, lm, ly, leap = lunar(eff)
    warn = []
    if lunar_cn(eff) != lunar_vn(eff, 7):
        warn.append("ÂM LỊCH LỆCH: Trung Quốc %s, Việt Nam %s (ngày, tháng, năm, nhuận). Đang dùng '%s'. Phải hỏi người dùng và nên chạy cả hai." % (lunar_cn(eff), lunar_vn(eff,7), a.lich))
    if birth.year < 1976: warn.append("Sinh trước 1976: múi giờ ở Việt Nam thay đổi theo vùng và thời kỳ. Xác nhận --tz (7 hoặc 8).")
    if birth.hour % 2 == 1 and birth.minute <= 15 or birth.hour % 2 == 0 and birth.minute >= 45:
        warn.append("Giờ sinh sát ranh giờ (trong 15 phút). Chạy cả hai canh giờ và so với đời thật.")
    if late: warn.append("Sinh giờ Tý muộn (23h-24h): đang dùng quy ước '%s'. Quy ước khác đổi trụ ngày và ngày âm." % a.ty_muon)
    if ld == 1 or ld >= 29: warn.append("Sinh sát ngày sóc: kiểm lại ngày âm.")
    month = lm
    if leap:
        if a.nhuan == "thang-sau" or (a.nhuan == "chia15" and ld > 15): month = lm % 12 + 1
        warn.append("Sinh tháng nhuận %d: quy ước '%s', an sao theo tháng %d. Đổi quy ước sẽ đổi cung Mệnh." % (lm, a.nhuan, month))

    # --- Bát Tự
    bj = birth + dt.timedelta(hours=8 - a.tz)
    allt = [t for y in (bj.year-1, bj.year, bj.year+1) for t in terms(y)]
    idx = max(i for i,(t,_) in enumerate(allt) if t <= bj)
    term_t, mb = allt[idx]; next_t = allt[idx+1][0]
    if min(bj - term_t, next_t - bj) < dt.timedelta(hours=2):
        warn.append("Sinh cách giờ giao tiết dưới 2 giờ: trụ tháng phụ thuộc độ chính xác của giờ sinh và múi giờ.")
    lap_xuan = next(t for t,b in terms(bj.year) if b == 2)
    by = bj.year if bj >= lap_xuan else bj.year - 1
    bys, byb = (by-4) % 10, (by-4) % 12
    ms = ((bys % 5)*2 + 2 + mod(mb-2)) % 10
    dg = sxtwl.fromSolar(eff.year, eff.month, eff.day).getDayGZ()
    nxt = civil + dt.timedelta(days=1) if late else civil
    hs = (sxtwl.fromSolar(nxt.year, nxt.month, nxt.day).getDayGZ().tg % 5 * 2 + hour) % 10
    p = {"năm":(GAN[bys],CHI[byb]), "tháng":(GAN[ms],CHI[mb]), "ngày":(GAN[dg.tg],CHI[dg.dz]), "giờ":(GAN[hs],CHI[hour])}
    dm = p["ngày"][0]

    print("=== DỮ LIỆU ===")
    print("Dương lịch %s, UTC%+g, %s | Âm lịch (%s): ngày %d tháng %d%s năm %d" % (birth.strftime("%d/%m/%Y %H:%M"), a.tz, a.gioi, a.lich, ld, lm, " nhuận" if leap else "", ly))
    for w in warn: print("CẢNH BÁO:", w)
    print("\n=== BÁT TỰ (Nhật can %s %s) ===" % (dm, ELEM[GAN.index(dm)]))
    for k,(g,c) in p.items():
        print("Trụ %-5s %-5s %-4s | can: %-11s | tàng: %s" % (k, g, c, "NHẬT CHỦ" if k=="ngày" else thap_than(g,dm),
              ", ".join("%s (%s)" % (h, thap_than(h,dm)) for h in HIDDEN[c])))
    keys = list(p)
    for i in range(4):
        for j in range(i+1,4):
            r = chi_rel(p[keys[i]][1], p[keys[j]][1])
            if r: print("Quan hệ %s-%s: %s" % (keys[i], keys[j], "; ".join(r)))
            gi, gj = GAN.index(p[keys[i]][0]), GAN.index(p[keys[j]][0])
            if abs(gi-gj) == 5: print("Hợp can %s-%s (mặc định không hóa)" % (keys[i], keys[j]))
    for s in full_sets([v[1] for v in p.values()]): print(s)
    print("Thần sát:"); [print("  " + s) for s in than_sat(p)]

    fwd = (bys % 2 == 0) == male
    delta = ((next_t - bj) if fwd else (bj - term_t)).total_seconds()/86400
    start_age = delta/3
    start = birth + dt.timedelta(days=start_age*365.2425)
    print("\nĐại vận (%s): khởi vận sau %.3f năm; sai số vài ngày tùy quy ước" % ("thuận" if fwd else "nghịch", start_age))
    cur_dv = None
    for i in range(1,10):
        s = start + dt.timedelta(days=(i-1)*3652.425); e = start + dt.timedelta(days=i*3652.425)
        g = GAN[(ms + (i if fwd else -i)) % 10]; c = CHI[mod(mb + (i if fwd else -i))]
        here = s.date() <= dt.date(a.nam_xem,7,1) < e.date()
        if here: cur_dv = (g,c)
        print("  %s %s (%s): %s -> %s%s" % (g, c, thap_than(g,dm), s.date(), e.date(), "  <== năm xem" if here else ""))

    Y = a.nam_xem; ys, yb = (Y-4) % 10, (Y-4) % 12
    print("\n--- Lưu niên và lưu nguyệt Bát Tự %d (%s %s, can là %s) ---" % (Y, GAN[ys], CHI[yb], thap_than(GAN[ys],dm)))
    def rels(c):
        t = {k:v[1] for k,v in p.items()}
        if cur_dv: t["đại vận"] = cur_dv[1]
        return "; ".join("%s %s: %s" % (k,v,", ".join(chi_rel(c,v))) for k,v in t.items() if chi_rel(c,v)) or "-"
    print("Lưu niên %s với gốc và đại vận: %s" % (CHI[yb], rels(CHI[yb])))
    seq = [t for t in terms(Y) if t[1] != 1] + [t for t in terms(Y+1) if t[1] in (1,2)]
    shift = dt.timedelta(hours=a.tz_xem - 8)
    for n in range(12):
        t0, b = seq[n]; t1 = seq[n+1][0]
        g = GAN[((ys % 5)*2 + 2 + n) % 10]
        print("  %s %-4s %s -> %s | can: %s | chi: %s" % (g, CHI[b], (t0+shift).strftime("%d/%m/%Y %H:%M"), (t1+shift).strftime("%d/%m/%Y %H:%M"), thap_than(g,dm), rels(CHI[b])))

    # --- Tử Vi
    tys, tyb = (ly-4) % 10, (ly-4) % 12
    c = an_sao(tys, tyb, month, ld, hour); menh = c["menh"]
    duong = tys % 2 == 0; thuan = duong == male
    age = Y - ly + 1
    print("\n=== TỬ VI (năm %s %s, %s %s) ===" % (GAN[tys], CHI[tyb], "Dương" if duong else "Âm", "Nam" if male else "Nữ"))
    print("Mệnh tại %s, Thân tại %s (cung %s). Cục: %s %d" % (CHI[menh], CHI[c["than"]], CUNG[mod(menh-c["than"])], c["hanh"], c["cuc"]))
    chu = "Tham Lang|Cự Môn|Lộc Tồn|Văn Khúc|Liêm Trinh|Vũ Khúc|Phá Quân|Vũ Khúc|Liêm Trinh|Văn Khúc|Lộc Tồn|Cự Môn".split("|")
    thanchu = "Hỏa Tinh|Thiên Tướng|Thiên Lương|Thiên Đồng|Văn Xương|Thiên Cơ".split("|")
    print("Mệnh chủ: %s (theo chi cung Mệnh) hoặc %s (theo chi năm); Thân chủ: %s" % (chu[menh], chu[tyb], thanchu[tyb % 6]))
    dh_b = None
    for step in range(12):
        b = mod(menh + (step if thuan else -step)); lo = c["cuc"] + 10*step
        if lo <= age <= lo+9: dh_b = b
    luu = luu_stars(ys, yb)
    for k in range(12):
        b = mod(menh - k); step = mod(b-menh) if thuan else mod(menh-b); lo = c["cuc"] + 10*step
        print("%-12s %s %-5s | đại hạn %3d-%3d%s | %s%s" % (CUNG[k], GAN[c["pstem"][b]], CHI[b], lo, lo+9, " <==" if b == dh_b else "",
              ", ".join(star_label(s,b) for s in c["stars"][b]) or "(trống)",
              " || " + ", ".join(luu[b]) if b in luu else ""))
    print("\nTứ Hóa gốc (%s): %s" % (GAN[tys], sihua_line(c, GAN[tys])))
    if dh_b is not None:
        print("Tứ Hóa đại hạn (cung %s, can %s, tuổi mụ %d): %s" % (CHI[dh_b], GAN[c["pstem"][dh_b]], age, sihua_line(c, GAN[c["pstem"][dh_b]])))
    print("Tứ Hóa lưu niên %d (%s): %s" % (Y, GAN[ys], sihua_line(c, GAN[ys])))
    print("Lưu niên Mệnh (Thái Tuế): %s (cung gốc %s)" % (CHI[yb], CUNG[mod(menh-yb)]))

    dau = mod(yb - (month-1) + hour)
    print("\n--- Lưu nguyệt %d (âm lịch %s). (A) Đẩu Quân là khung chính; (B), (C) để thử độ nhạy ---" % (Y, a.lich))
    d = dt.date(Y,1,15); segs = []
    while d <= dt.date(Y+1,3,1):
        x = lunar(d)
        if x[2] == Y:
            if segs and segs[-1][0] == (x[1], x[3]): segs[-1][2] = d
            else: segs.append([(x[1], x[3]), d, d])
        d += dt.timedelta(days=1)
    for (m, lp), s, e in segs:
        ca, cb, cc = mod(dau+m-1), mod(yb+m-1), mod(2+m-1)
        mstem = GAN[((ys % 5)*2 + 2 + m-1) % 10]
        print("Tháng %2d%s %s -> %s | (A) Mệnh tháng %s=%s | (B) %s | (C) %s" % (m, "n" if lp else " ", s.strftime("%d/%m/%Y"), e.strftime("%d/%m/%Y"),
              CHI[ca], CUNG[mod(menh-ca)], CHI[cb], CHI[cc]))
        print("     Hóa theo can cung %s: %s" % (GAN[c["pstem"][ca]], ", ".join("%s@%s" % (h, CHI[pos_of(c,x)]) for h,x in zip(HUA, SIHUA[GAN[c["pstem"][ca]]]))))
        print("     Hóa theo can tháng %s: %s" % (mstem, ", ".join("%s@%s" % (h, CHI[pos_of(c,x)]) for h,x in zip(HUA, SIHUA[mstem]))))

if __name__ == "__main__":
    main()
