from pydantic_settings  import BaseSettings

class Settings(BaseSettings):
    FIREBASE_CREDENTIALS: str = "backend/serviceAccountkey.json"
    DATABASE_URL: str = ""
    
    class Config:
        env_file = ".env"
        
settings = Settings()
    