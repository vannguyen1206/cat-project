#!/usr/bin/env python3
"""Kiểm nội bộ tái lập được cho Bộ dữ liệu 02 (RC-10, R20-09).

Chỉ dùng dữ liệu đã có trong kho (dữ liệu giả/công khai trong repo), không gọi
mạng, không dịch vụ ngoài. Đây là công cụ KIỂM DỮ LIỆU KIỂM THỬ, không phải mã
sản phẩm và không phải quy tắc sản phẩm. Kết quả chỉ chứng minh bộ dữ liệu nhất
quán với quy ước "thử" ghi trong README của bộ; KHÔNG chứng minh đáp án đúng
chuyên môn, KHÔNG công nhận Golden, KHÔNG mở cách ly A2-001.

Cách chạy (từ thư mục docs/):
    python3 -I test-data/errata/kiem-du-lieu/kiem_bo02.py
Mã thoát 0 khi mọi kiểm khớp; 1 khi có sai lệch.
"""
import csv
import hashlib
import json
import os
import platform
import sys
import unicodedata
from datetime import date, datetime, timezone
from decimal import Decimal
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
P02 = os.path.join(DOCS, "test-data", "CAT_Test_Pack_02")
D01 = os.path.join(DOCS, "test-data", "CAT_Test_Data_01")

INPUTS = [
    os.path.join(P02, "astrology-40.csv"),
    os.path.join(P02, "numerology-60.csv"),
    os.path.join(P02, "house-boundary-16.csv"),
    os.path.join(D01, "house-vectors.json"),
    os.path.join(DOCS, "test-data", "bang-112-delta-hien-hanh.csv"),
]

fails = []


def md5(path):
    with open(path, "rb") as fh:
        return hashlib.md5(fh.read()).hexdigest()


def rows(path):
    with open(path, encoding="utf-8-sig", newline="") as fh:
        return list(csv.DictReader(fh))


def tzdb_version():
    for p in ("/usr/share/zoneinfo/tzdata.zi",):
        try:
            with open(p, encoding="utf-8") as fh:
                return fh.readline().strip().replace("# version ", "")
        except OSError:
            pass
    return "khong ro"


def check(name, ok, detail=""):
    print(("KHOP " if ok else "LECH ") + name + (" | " + detail if detail else ""))
    if not ok:
        fails.append(name)


# 1. Giờ địa phương -> UTC (astrology-40)
def k1_utc():
    n_ok = n_cmp = 0
    skipped = []
    for r in rows(INPUTS[0]):
        rid, d, t, z, exp = r["id"], r["date"], r["time"], r["zone_reference"], r["expected_utc"]
        if not z or not t or ":" not in t or "–" in t or not exp[:4].isdigit():
            skipped.append(rid)
            continue
        try:
            y, m, dd = map(int, d.split("-"))
            hh, mi = map(int, t.split(":"))
            local = datetime(y, m, dd, hh, mi, tzinfo=ZoneInfo(z))
        except ValueError:
            skipped.append(rid)
            continue
        expected = [e.strip() for e in exp.split("/")]
        got = []
        for fold in (0, 1):
            u = local.replace(fold=fold).astimezone(timezone.utc).isoformat()
            if u not in got:
                got.append(u)
        n_cmp += 1
        same = sorted(got) == sorted(expected)
        n_ok += same
        if not same:
            check("UTC " + rid, False, f"kỳ vọng {expected} / tính {got}")
    check("UTC: so expected_utc", n_ok == n_cmp, f"{n_ok}/{n_cmp} ca; không so (không có UTC xác định): {','.join(skipped)}")
    # A2-014: giờ không tồn tại (khứ hồi lệch)
    loc = datetime(2000, 4, 2, 2, 30, tzinfo=ZoneInfo("America/New_York"))
    back = loc.astimezone(timezone.utc).astimezone(ZoneInfo("America/New_York"))
    check("A2-014 giờ 02:30 2000-04-02 New York không tồn tại", back.replace(tzinfo=None) != loc.replace(tzinfo=None))
    # A2-004: 29/02/2001 không hợp lệ
    try:
        date(2001, 2, 29)
        check("A2-004 29/02/2001 không hợp lệ", False)
    except ValueError:
        check("A2-004 29/02/2001 không hợp lệ", True)


# 2. Thần số học (numerology-60) theo quy ước "Pythagoras thử" của README
MASTERS = {11, 22, 33}


def reduce_(n, keep=True):
    while n > 9 and not (keep and n in MASTERS):
        n = sum(int(c) for c in str(n))
    return n


def letter_value(ch):
    return (ord(ch) - ord("A")) % 9 + 1


def normalize(name):
    s = name.replace("Đ", "D").replace("đ", "d")
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return s.upper()


def k2_numerology():
    bad = []
    n_date = n_name = 0
    for r in rows(INPUTS[1]):
        rid = r["id"]
        seg = r["life_path_segmented"]
        if seg:
            y, m, d = map(int, r["birth_date"].split("-"))
            date(y, m, d)
            s = reduce_(reduce_(m) + reduce_(d) + reduce_(y))
            direct = reduce_(sum(int(c) for c in r["birth_date"] if c.isdigit()))
            if str(s) != seg or str(direct) != r["life_path_direct_variant"]:
                bad.append(rid + " life_path")
            if r["birthday_raw"] and (int(r["birthday_raw"]) != d or str(reduce_(d)) != r["birthday_reduced_candidate"]):
                bad.append(rid + " birthday")
            n_date += 1
        elif r["birth_date"]:
            # Không có life path: ngày phải không hợp lệ hoặc ở tương lai so mốc pack (2026-12-21)
            try:
                y, m, d = map(int, r["birth_date"].split("-"))
                if date(y, m, d) <= date(2026, 12, 21):
                    bad.append(rid + " ngày hợp lệ nhưng thiếu life path")
            except ValueError:
                pass
        if r["name_sum"]:
            letters = [c for c in normalize(r["birth_name"]) if "A" <= c <= "Z"]
            total = sum(letter_value(c) for c in letters)
            if str(total) != r["name_sum"] or str(reduce_(total)) != r["expression_candidate"]:
                bad.append(rid + " name")
            if r["vowel_sum_no_Y"]:
                v = sum(letter_value(c) for c in letters if c in "AEIOU")
                cnt = sum(letter_value(c) for c in letters if c not in "AEIOU")
                if (str(v), str(cnt), str(reduce_(v)), str(reduce_(cnt))) != (
                    r["vowel_sum_no_Y"], r["consonant_sum_no_Y"], r["soul_candidate"], r["personality_candidate"]):
                    bad.append(rid + " soul/personality")
            elif "Y" not in letters:
                bad.append(rid + " thiếu soul/personality dù không có Y")
            n_name += 1
    check("Thần số học theo ngày (life path tách/gộp, birthday)", not [b for b in bad if "name" not in b and "soul" not in b], f"{n_date} ca có ngày tính được")
    check("Thần số học theo tên (tổng, expression, nguyên âm/phụ âm không Y)", not [b for b in bad if "name" in b or "soul" in b], f"{n_name} ca có tên")
    if bad:
        print("  chi tiết lệch: " + ", ".join(bad))


# 3. Chia nhà Whole Sign / Equal (số thập phân, không float)
def houses(asc, pt):
    # Decimal: % và // giữ dấu số bị chia, nên chuẩn hóa về [0, 360) trước khi chia.
    asc, pt = Decimal(asc), Decimal(pt)
    ws = (int(pt // 30) - int(asc // 30)) % 12 + 1
    diff = ((pt - asc) % 360 + 360) % 360
    eq = int(diff // 30) + 1
    return ws, eq


def k3_houses():
    n = ok = 0
    for r in rows(INPUTS[2]):
        n += 1
        ok += houses(r["asc_deg"], r["point_deg"]) == (int(r["whole_sign_expected"]), int(r["equal_asc_expected"]))
    with open(INPUTS[3], encoding="utf-8") as fh:
        for v in json.load(fh):
            n += 1
            ok += houses(str(v["ascDeg"]), str(v["pointDeg"])) == (v["wholeSign"], v["equalFromAsc"])
    check("Chia nhà H2 (16) + H (12)", ok == n, f"{ok}/{n}")


# 4. Đổi cung floor(lon/30) cho giá trị A2-001 (chỉ phép đổi; giá trị đang CÁCH LY)
def k4_sign():
    pairs = {"267.583333": 8, "327.583333": 10, "10.400000": 0, "40.400000": 1}
    ok = all(int(Decimal(k) // 30) == v for k, v in pairs.items())
    check("Đổi cung floor(lon/30) cho 4 giá trị Sao Hỏa/Sao Thổ (pack và ứng viên, không là Golden)", ok)


# 5. Đếm bảng 112 hiện hành
def k5_bang112():
    rs = rows(INPUTS[4])
    from collections import Counter
    c = Counter(r["phan_loai_hien_hanh"] for r in rs)
    y = sum(1 for r in rs if r["phan_loai_hien_hanh"] == "Du_ve" and r["phu_nho_dk_moi_R10"] == "Y")
    exp = {"Du_ve": 72, "Mot_phan": 26, "Cho_quyet_dinh": 7, "Baseline_F01": 5, "Thieu": 1, "Hoan": 1}
    check("bang-112 hiện hành 72/26/7/5/1/1, 19 Du_ve nhờ ĐK mới", len(rs) == 112 and dict(c) == exp and y == 19, f"{len(rs)} dòng; {dict(c)}; Du_ve nhờ ĐK mới={y}")


if __name__ == "__main__":
    print("Chạy lúc (UTC):", datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"))
    print("Python:", platform.python_version(), "| tzdb hệ thống:", tzdb_version(), "(pack ghi 2026c)")
    for p in INPUTS:
        print("Đầu vào:", os.path.relpath(p, DOCS), md5(p))
    k1_utc()
    k2_numerology()
    k3_houses()
    k4_sign()
    k5_bang112()
    print("TỔNG:", "mọi kiểm KHỚP" if not fails else f"{len(fails)} kiểm LỆCH: {fails}")
    sys.exit(1 if fails else 0)
