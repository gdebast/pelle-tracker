from tests.helper import make

def test_list_is_empty_at_start(client):
    r = client.get("/api/inventory")
    assert r.status_code == 200
    assert r.json() == {"points":[]}

def test_one_contribution_increase_the_inventory(client):
    make(client,"2026-01-01",10)
    r = client.get("/api/inventory")
    assert r.status_code == 200
    response = r.json()["points"]
    assert response[0] == {"date":"2026-01-01", "inventory":10}

def test_inventory_is_cumlative(client):
    make(client,"2026-01-01",10)
    make(client,"2026-01-02",10)
    r = client.get("/api/inventory")
    assert r.status_code == 200
    response = r.json()["points"]
    assert len(response) == 2
    assert response[0] == {"date":"2026-01-01", "inventory":10}
    assert response[1] == {"date":"2026-01-02", "inventory":20}

def test_inventory_accepts_optional_from_date(client):
    make(client,"2026-01-01",10)
    make(client,"2026-01-02",-10)
    make(client,"2026-01-03",30)
    r = client.get("/api/inventory", params={"date_from": "2026-01-02"})
    assert r.status_code == 200
    response = r.json()["points"]
    assert response[0] == {"date":"2026-01-02", "inventory":0}
    assert response[1] == {"date":"2026-01-03", "inventory":30}

def test_inventory_accepts_optional_to_date(client):
    make(client,"2026-01-01",10)
    make(client,"2026-01-02",-10)
    make(client,"2026-01-03",30)
    r = client.get("/api/inventory", params={"date_to": "2026-01-02"})
    assert r.status_code == 200
    response = r.json()["points"]
    assert response[0] == {"date":"2026-01-01", "inventory":10}
    assert response[1] == {"date":"2026-01-02", "inventory":0}