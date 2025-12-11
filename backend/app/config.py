from pydantic_settings import BaseSettings
from pathlib import Path


class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str = "CHANGE_THIS_SECRET"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7
    S3_BUCKET: str = ""
    S3_ENDPOINT: str = ""   # e.g. https://nyc3.digitaloceanspaces.com
    S3_KEY: str = ""
    S3_SECRET: str = ""
    PAYMENT_PROVIDER: str = "mock"  # "flutterwave" / "paystack" / "stripe" / "mock"
    BASE_URL: str = "http://localhost:8000"

    class Config:
        env_file = Path(__file__).parent / ".env"
        env_file_encoding = "utf-8"


settings = Settings()
