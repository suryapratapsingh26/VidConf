from datetime import datetime
from pydantic import BaseModel, Field


class ParticipantCreate(BaseModel):
    display_name: str = Field(min_length=1, max_length=120)
    is_host: bool = False


class ParticipantRead(BaseModel):
    id: int
    meeting_id: str
    display_name: str
    is_host: bool
    joined_at: datetime
    left_at: datetime | None = None

    model_config = {"from_attributes": True}
