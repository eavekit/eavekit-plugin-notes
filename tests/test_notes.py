import pytest
from eavekit import Refuse, check

from eavekit_notes import service


def test_write_and_read(client):
    assert client.post("/notes", json={"text": "一"}).status_code == 200
    assert [r["text"] for r in client.get("/notes").json()["rows"]] == ["一"]


@pytest.mark.parametrize("method,path,perm", [("GET", "/notes", None), ("POST", "/notes", "notes:edit")])
def test_who_may(client, method, path, perm):
    del client.headers["x-can"]
    assert client.request(method, path, json={"text": "x"}).status_code == 401
    assert client.request(method, path, json={"text": "x"}, headers={"x-can": ""}).status_code == (403 if perm else 200)


def test_full(client, site):
    site.stored["notes_max"] = "1"
    client.post("/notes", json={"text": "一"})
    got = client.post("/notes", json={"text": "二"})
    assert got.status_code == 409 and "最多 1 条" in got.json()["detail"]


def test_too_long_is_refused(client, kit, site):
    """不悄悄截断。别的插件直接调函数也一样。"""
    assert client.post("/notes", json={"text": "长" * 200}).status_code == 200
    assert {client.post("/notes", json={"text": t}).status_code for t in ("", "长" * 201)} == {422}
    with site.session() as db, pytest.raises(Refuse, match="200"):
        service.add(db, 1, "长" * 201, 9)


def test_trim(kit, site):
    with site.session() as db:
        service.add(db, 1, "", 9)
        service.add(db, 1, "留着", 9)
        db.commit()
        kit.run_tasks(db)
        assert [r["text"] for r in service.rows(db)] == ["留着"]


def test_functions_do_not_commit(kit, site):
    """给别的插件用的函数，提交由调用的一方来。"""
    with site.session() as db, check.no_commit(db):
        service.add(db, 1, "一", 9)
        with pytest.raises(Refuse):
            service.add(db, 1, "二", 1)
        service.trim(db)


def test_in_english(client, site):
    site.stored["notes_max"] = "1"
    client.post("/notes", json={"text": "a"})
    ask = {"json": {"text": "b"}, "headers": {"accept-language": "en-US,en;q=0.9"}}
    assert "最多 1 条" in client.post("/notes", **ask).json()["detail"]
    site.languages = ("zh-CN", "en")
    assert client.post("/notes", **ask).json()["detail"] == "The limit of 1 note has been reached. Delete some notes first"
