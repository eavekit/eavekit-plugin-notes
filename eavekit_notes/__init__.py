"""便签插件：记几条短便签。声明和接线放这里，表在 store.py，做事的函数在 service.py。"""

from eavekit import Permission, Plugin, Setting, Task
from fastapi import APIRouter
from pydantic import BaseModel, ConfigDict, Field

from . import service, store


class NoteIn(BaseModel):
    """写的内容放在请求体里，不放网址：网址会留在服务器的访问日志里。"""
    model_config = ConfigDict(extra="forbid")
    text: str = Field(min_length=1, max_length=store.LONGEST)


class Notes(Plugin):
    name = "notes"
    title = "便签"
    tags = ("内容", "工具")
    protocol = "0.1"
    version = "0.2.8"
    project = "eavekit/eavekit-plugin-notes"
    metadata = store.meta
    permissions = (Permission("notes:edit", "编辑便签", "便签"),)
    settings = (Setting("notes_max", "便签数量上限", 100, "达到上限后无法新增，0 到 10000", least=0, most=10_000),)
    tasks = (Task("清理空的便签", "trim", minutes=60),)

    def trim(self, db):
        service.trim(db)
        db.commit()

    def routers(self):
        host = self.kit.host
        api = APIRouter(prefix="/notes")

        @api.get("")
        def some(me=host.user(), db=host.db()):
            """列出来"""
            return {"rows": service.rows(db)}

        @api.post("")
        def add(body: NoteIn, me=host.user("notes:edit"), db=host.db()):
            """写一条"""
            new = service.add(db, me.id, body.text, host.setting("notes_max"))
            db.commit()
            return {"id": new}

        return [api]
