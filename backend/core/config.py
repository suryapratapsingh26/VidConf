from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Zoom Clone API"
    api_prefix: str = "/api"
    database_url: str = "sqlite:///./database.db"
    frontend_url: str = "http://localhost:3000"
    cors_origins: str = "http://localhost:3000,https://*.vercel.app"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def allowed_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
