from fastapi import APIRouter, Depends
from app.api.deps.auth import verify_token
from app.services.task_service import TaskService
from app.models.task_model import Task

router = APIRouter(prefix="/tasks", tags=["Tasks"])

@router.get("/")
def get_tasks(user=Depends(verify_token)):
    return TaskService.get_all(user["uid"])

@router.post("/")
def create_task(task: Task, user=Depends(verify_token)):
    return TaskService.create(user["uid"], task)