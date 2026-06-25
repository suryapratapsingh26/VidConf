from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.meeting import MeetingCreateResponse, ScheduledMeetingCreate
from services.meeting_service import create_scheduled_meeting

router = APIRouter(prefix="/schedule", tags=["schedule"])


@router.post("", response_model=MeetingCreateResponse, status_code=201)
def schedule_meeting(payload: ScheduledMeetingCreate, db: Session = Depends(get_db)):
    meeting = create_scheduled_meeting(db, payload)
    return {"meeting_id": meeting.meeting_id, "invite_link": meeting.invite_link, "meeting_details": meeting}
