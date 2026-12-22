def make(client, date="2026-01-10", quantity=20):
    r = client.post("/api/inventorycontributions", json={"date": date, "quantity": quantity})
    assert r.status_code == 201
    return r.json()