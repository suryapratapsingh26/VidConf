from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.meeting import InstantMeetingCreate, MeetingCreateResponse, MeetingDetail, MeetingRead
from schemas.participant import ParticipantCreate, ParticipantRead
from services import meeting_service, participant_service

router = APIRouter(prefix="/meetings", tags=["meetings"])


@router.post("/instant", response_model=MeetingCreateResponse, status_code=201)
def create_instant_meeting(payload: InstantMeetingCreate, db: Session = Depends(get_db)):
    meeting = meeting_service.create_instant_meeting(db, payload)
    return {"meeting_id": meeting.meeting_id, "invite_link": meeting.invite_link, "meeting_details": meeting}


@router.get("/upcoming", response_model=list[MeetingRead])
def upcoming_meetings(db: Session = Depends(get_db)):
    return meeting_service.get_upcoming_meetings(db)


@router.get("/recent", response_model=list[MeetingRead])
def recent_meetings(db: Session = Depends(get_db)):
    return meeting_service.get_recent_meetings(db)


@router.get("/{meeting_id}", response_model=MeetingDetail)
def validate_meeting(meeting_id: str, db: Session = Depends(get_db)):
    meeting = meeting_service.get_meeting(db, meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting


@router.post("/{meeting_id}/join", response_model=ParticipantRead, status_code=201)
def join_meeting(meeting_id: str, payload: ParticipantCreate, db: Session = Depends(get_db)):
    meeting = meeting_service.get_meeting(db, meeting_id)
    if not meeting or meeting.status == "ended":
        raise HTTPException(status_code=404, detail="Meeting is unavailable")
    return participant_service.add_participant(db, meeting_id, payload)


@router.get("/{meeting_id}/participants", response_model=list[ParticipantRead])
def participants(meeting_id: str, db: Session = Depends(get_db)):
    meeting = meeting_service.get_meeting(db, meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return participant_service.list_participants(db, meeting_id)


@router.patch("/{meeting_id}/end", response_model=MeetingRead)
def end_meeting(meeting_id: str, db: Session = Depends(get_db)):
    meeting = meeting_service.get_meeting(db, meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting_service.end_meeting(db, meeting)
