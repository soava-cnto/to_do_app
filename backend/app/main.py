from fastapi import FastAPI
from app.config.firebase_config import init_firebase
from app.api.routes import tasks

app = FastAPI()

@app.on_event("startup")
def startup_event():
    init_firebase()

@app.get("/health")
def health():
    return {"status": "ok"}

app.include_router(tasks.router)
