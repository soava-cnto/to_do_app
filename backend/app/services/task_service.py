from app.utils.firebase_client import get_db
from app.models.task_model import Task
import uuid

class TaskService:
    
    @staticmethod
    def get_all(user_id: str):
        ref = get_db().child(user_id)
        data = ref.get()
        return data or {}
    
    @staticmethod
    def create(user_id: str, task: Task):
        ref = get_db().child(user_id)
        task_id = str(uuid.uuid4())
        ref.child(task_id).set(task.dict())
        return {"id": task_id, **task.dict()}