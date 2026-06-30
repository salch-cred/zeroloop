from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # App
    app_name: str = "Zeroloop"
    debug: bool = False
    secret_key: str

    # Database
    database_url: str  # postgresql+asyncpg://...

    # Redis
    redis_url: str = "redis://localhost:6379"

    # Temporal
    temporal_host: str = "localhost:7233"
    temporal_namespace: str = "default"
    temporal_task_queue: str = "zeroloop-flows"

    # Supabase
    supabase_url: str
    supabase_anon_key: str
    supabase_service_key: str

    # Stripe
    stripe_secret_key: str
    stripe_price_id: str  # price_xxx ($1/month)
    stripe_webhook_secret: str

    # LLM defaults (free)
    groq_api_key: str = ""
    gemini_api_key: str = ""

    # Storage
    r2_account_id: str = ""
    r2_access_key: str = ""
    r2_secret_key: str = ""
    r2_bucket: str = "zeroloop"

    class Config:
        env_file = ".env"


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
