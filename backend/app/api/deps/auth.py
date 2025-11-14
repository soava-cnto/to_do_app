from fastapi import Depends, HTTPException, Header
import firebase_admin
from firebase_admin import auth

async def verify_token(authorization: str = Header(None)):
    if authorization is None:
        raise HTTPException(status_code=401, detail="Missing authorization header")
    
    try:
        _, token = authorization.split(" ")
        decoded = auth.verify_id_token(token)
        return decoded
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")