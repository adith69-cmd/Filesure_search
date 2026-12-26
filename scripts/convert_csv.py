import csv
import json
import os
import sys

src = sys.argv[1] if len(sys.argv) > 1 else "companies.csv"
out = "public/companies.json"

if not os.path.exists(src):
    print(f"ERROR: {src} not found. Put companies.csv in the project root or pass its path.")
    sys.exit(1)

with open(src, "r", encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))

os.makedirs("public", exist_ok=True)
with open(out, "w", encoding="utf-8") as f:
    json.dump(rows, f, indent=2, ensure_ascii=False)

print("Wrote", out)
print("Rows:", len(rows))
print("Columns:", list(rows[0].keys()) if rows else [])