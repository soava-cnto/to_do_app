from firebase_admin import db

def get_db():
    return db.reference("/tasks")
