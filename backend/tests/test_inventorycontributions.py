from tests.helper import make

def test_list_is_empty_at_start(client):
    r = client.get("/api/inventorycontributions")
    assert r.status_code == 200
    assert r.json() == {"count":0, "contributions":[]}


def test_create_returns_the_record_with_an_id(client):
    created = make(client)
    assert created["id"] >= 1
    assert created["date"] == "2026-01-10"
    assert created["quantity"] == 20


def test_list_is_sorted_by_date_not_by_insertion(client):
    make(client, "2026-03-01", 5)
    make(client, "2026-01-01", 30)
    make(client, "2026-02-01", 15)
    response = client.get("/api/inventorycontributions").json()
    assert response["count"] == 3
    dates = [contr["date"] for contr in response["contributions"]]
    assert dates == ["2026-03-01", "2026-02-01", "2026-01-01"]


def test_date_filter(client):
    make(client, "2026-01-01")
    make(client, "2026-02-01")
    make(client, "2026-03-01")
    r = client.get("/api/inventorycontributions", params={"date_from": "2026-02-01", "date_to": "2026-02-28"})
    assert [x["date"] for x in r.json()["contributions"]] == ["2026-02-01"]

def test_top_filter(client):
    make(client, "2026-03-01", 5)
    make(client, "2026-01-01", 30)
    make(client, "2026-02-01", 15)
    r = client.get("/api/inventorycontributions", params={"top": 1})
    assert [x["date"] for x in r.json()["contributions"]] == ["2026-03-01"]

def test_skip_filter(client):
    make(client, "2026-03-01", 5)
    make(client, "2026-01-01", 30)
    make(client, "2026-02-01", 15)
    r = client.get("/api/inventorycontributions", params={"skip": 2})
    assert [x["date"] for x in r.json()["contributions"]] == ["2026-01-01"]

def test_top_skip_filter(client):
    make(client, "2026-03-01", 5)
    make(client, "2026-01-01", 30)
    make(client, "2026-02-01", 15)
    r = client.get("/api/inventorycontributions", params={"top": 1,"skip": 1})
    assert [x["date"] for x in r.json()["contributions"]] == ["2026-02-01"]

def test_invalid_date_is_rejected(client):
    r = client.post("/api/inventorycontributions", json={"date": "not-a-date", "bags": 3})
    assert r.status_code == 422


def test_missing_field_is_rejected(client):
    r = client.post("/api/inventorycontributions", json={"date": "2026-01-10"})
    assert r.status_code == 422


def test_update(client):
    created = make(client)
    r = client.put(f"/api/inventorycontributions/{created['id']}", json={"date": "2026-01-11", "quantity": 18.5})
    assert r.status_code == 200
    assert r.json() == {"id": created["id"], "date": "2026-01-11", "quantity": 18.5}


def test_update_unknown_id_is_404(client):
    r = client.put("/api/inventorycontributions/999", json={"date": "2026-01-11", "quantity": 1})
    assert r.status_code == 404


def test_delete(client):
    created = make(client)
    assert client.delete(f"/api/inventorycontributions/{created['id']}").status_code == 204
    assert client.get("/api/inventorycontributions").json() == {"count":0, "contributions":[]}


def test_delete_unknown_id_is_404(client):
    assert client.delete("/api/inventorycontributions/999").status_code == 404


def test_bulk_import(client):
    payload = [{"date": "2026-01-01", "quantity": 30}, {"date": "2026-01-15", "quantity": 22}]
    r = client.post("/api/inventorycontributions/bulk", json=payload)
    assert r.status_code == 201
    assert len(r.json()) == 2
    assert len(client.get("/api/inventorycontributions").json()) == 2


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}