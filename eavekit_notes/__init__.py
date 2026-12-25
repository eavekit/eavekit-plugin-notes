"""便签插件：记几条短便签。声明和接线放这里，表在 store.py，做事的函数在 service.py。"""

from eavekit import Permission, Plugin, Setting, Task
from fastapi import APIRouter

from . import service, store


class Notes(Plugin):
    name = "notes"
    title = "便签"
    protocol = "0.1"
    version = "0.1.0"
    metadata = store.meta
    permissions = (Permission("notes:edit", "写便签", "便签"),)
    settings = (Setting("notes_max", "最多几条", 100, "到了就不能再写"),)
    tasks = (Task("清理空的便签", "trim", minutes=60),)

    def trim(self, db):
        service.trim(db)
        db.commit()

    def routers(self):
        host = self.kit.host
        api = APIRouter(prefix="/notes")

        @api.get("")
        def some(me=host.user(), db=host.db()):
            return {"rows": service.rows(db)}

        @api.post("")
        def add(text: str, me=host.user("notes:edit"), db=host.db()):
            new = service.add(db, me.id, text, host.setting("notes_max"))
            db.commit()
            return {"id": new}

        return [api]
