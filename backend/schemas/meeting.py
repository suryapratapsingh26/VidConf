from datetime import datetime
from pydantic import BaseModel, Field

from schemas.participant import ParticipantRead


class InstantMeetingCreate(BaseModel):
    host_name: str = Field(default="Host", min_length=1, max_length=120)
    title: str = Field(default="Instant Meeting", min_length=1, max_length=160)


class ScheduledMeetingCreate(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    description: str | None = None
    host_name: str = Field(default="Host", min_length=1, max_length=120)
    start_time: datetime
    duration: int = Field(default=30, ge=5, le=1440)


class MeetingRead(BaseModel):
    id: int
    meeting_id: str
    title: str
    description: str | None
    host_name: str
    status: str
    meeting_type: str
    start_time: datetime
    duration: int
    invite_link: str
    created_at: datetime

    model_config = {"from_attributes": True}


class MeetingDetail(MeetingRead):
    participants: list[ParticipantRead] = []


class MeetingCreateResponse(BaseModel):
    meeting_id: str
    invite_link: str
    meeting_details: MeetingRead
