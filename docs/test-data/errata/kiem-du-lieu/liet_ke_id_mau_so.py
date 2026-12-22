#!/usr/bin/env python3
"""Liệt kê ID đứng sau các mẫu số kiểm thần số học cũ (58, 55, 35) và mới (60, 57, 37, 33).

Chỉ đọc numerology-60.csv trong kho, không mạng. Không đổi kiem_bo02.py.
Chạy từ docs/: python3 -I test-data/errata/kiem-du-lieu/liet_ke_id_mau_so.py
"""
import csv, os
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "..", "..", "CAT_Test_Pack_02", "numerology-60.csv")
R = list(csv.DictReader(open(SRC, encoding="utf-8-sig", newline="")))


def valid(s):
    try:
        date(*map(int, s.split("-")))
        return True
    except ValueError:
        return False


def show(ids):
    nums, out = sorted(int(i[3:]) for i in ids), []
    for n in nums:
        if out and out[-1][1] == n - 1:
            out[-1][1] = n
        else:
            out.append([n, n])
    return "N2-" + ", ".join(f"{a:03d}" if a == b else f"{a:03d}..{b:03d}" for a, b in out) if out else "(không)"


def say(name, ids):
    print(f"{name}: {len(ids)} | {show(ids)}")


has_date = {r["id"] for r in R if r["birth_date"]}
old_date = {r["id"] for r in R if r["birth_date"] and valid(r["birth_date"])}
new_date = {r["id"] for r in R if r["life_path_segmented"]}
has_name = {r["id"] for r in R if r["birth_name"]}
# Tập lệnh cũ gặp ngày không hợp lệ thì bỏ cả dòng (continue), nên bỏ luôn phần tên.
old_name = {r["id"] for r in R if r["birth_name"] and valid(r["birth_date"])}
new_name = {r["id"] for r in R if r["name_sum"]}

print("== NGÀY ==")
say("MỚI, dòng có ngày", has_date)
say("CŨ, dòng có ngày (thực ra: ngày có thật)", old_date)
say("  có ở mới, không ở cũ", has_date - old_date)
say("MỚI, ca tính được (có life path trong pack)", new_date)
say("  58 cũ trừ 57 mới", old_date - new_date)
bad3 = has_date - new_date
say("  ba ca không tính", bad3)
say("  58 cũ trừ đủ ba ca đó, theo ID", old_date - bad3)
print(f"  58 - 3 theo số học = {len(old_date) - len(bad3)} (trừ trùng {show(bad3 - old_date)})")
print("== TÊN ==")
say("MỚI, dòng có trường tên", has_name)
say("CŨ, dòng tên đã đếm", old_name)
say("  có ở mới, không ở cũ", has_name - old_name)
say("MỚI, ca có tổng chữ trong pack", new_name)
say("  chỉ ở cũ (đếm nhưng không có gì để so)", old_name - new_name)
say("  chỉ ở mới (cũ bỏ sót)", new_name - old_name)
say("  cũ thực sự so được tổng chữ", old_name & new_name)
