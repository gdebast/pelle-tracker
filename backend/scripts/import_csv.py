"""Import a CSV (header: date,quantity; dates as YYYY-MM-DD) through the bulk endpoint.

Usage:  python backend/scripts/import_csv.py backend/scripts/inventory_contributions.csv http://localhost:8000
"""
import csv
import sys

import httpx

csv_path, base_url = sys.argv[1], sys.argv[2].rstrip("/")

with open(csv_path, newline="", encoding="utf-8") as f:
    rows = [{"date": r["date"].strip(), "quantity": float(r["quantity"])} for r in csv.DictReader(f)]

response = httpx.post(f"{base_url}/api/inventorycontributions/bulk", json=rows, timeout=30)
response.raise_for_status()
print(f"Imported {len(response.json())} records")