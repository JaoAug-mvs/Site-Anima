"""Backend tests for AnimaSoftwares API.

Covers:
- Health/root endpoint
- Contact submission CRUD + validation
- Status regression
"""
import os
import pytest
import requests
from datetime import datetime

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://dimension-studio-2.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
class TestRoot:
    def test_root_returns_greeting(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert isinstance(data["message"], str)
        assert len(data["message"]) > 0


# ---------- Contact ----------
class TestContact:
    def test_create_contact_success(self, session):
        payload = {
            "name": "TEST_John Doe",
            "email": "test_john@example.com",
            "project_description": "We need a 3D real-time visualization for a building."
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["project_description"] == payload["project_description"]
        assert "created_at" in data
        # ISO timestamp parseable
        datetime.fromisoformat(data["created_at"].replace("Z", "+00:00"))
        # No mongo _id leaked
        assert "_id" not in data

    def test_create_invalid_email(self, session):
        r = session.post(f"{API}/contact", json={
            "name": "TEST_Bad Email",
            "email": "not-an-email",
            "project_description": "desc"
        })
        assert r.status_code == 422

    def test_create_missing_field(self, session):
        r = session.post(f"{API}/contact", json={
            "name": "TEST_No Email",
            "project_description": "desc"
        })
        assert r.status_code == 422

    def test_create_empty_strings(self, session):
        r = session.post(f"{API}/contact", json={
            "name": "",
            "email": "x@y.com",
            "project_description": ""
        })
        assert r.status_code == 422

    def test_list_contact_sorted_desc_no_id(self, session):
        # Seed two
        session.post(f"{API}/contact", json={
            "name": "TEST_A", "email": "a@test.com", "project_description": "first"
        })
        session.post(f"{API}/contact", json={
            "name": "TEST_B", "email": "b@test.com", "project_description": "second"
        })
        r = session.get(f"{API}/contact")
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert len(rows) >= 2
        # No mongo _id leaked
        for row in rows:
            assert "_id" not in row
            assert "id" in row
            assert "created_at" in row
        # Sorted desc
        timestamps = [datetime.fromisoformat(r["created_at"].replace("Z", "+00:00")) for r in rows]
        assert timestamps == sorted(timestamps, reverse=True)


# ---------- Status regression ----------
class TestStatus:
    def test_create_and_list_status(self, session):
        r = session.post(f"{API}/status", json={"client_name": "TEST_client"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["client_name"] == "TEST_client"
        assert "id" in data and "timestamp" in data

        r2 = session.get(f"{API}/status")
        assert r2.status_code == 200
        rows = r2.json()
        assert isinstance(rows, list)
        assert any(row["client_name"] == "TEST_client" for row in rows)
        for row in rows:
            assert "_id" not in row
