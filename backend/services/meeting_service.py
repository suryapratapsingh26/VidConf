from datetime import datetime, timedelta
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from models.meeting import Meeting
from schemas.meeting import InstantMeetingCreate, ScheduledMeetingCreate
from utils.invite_link import generate_invite_link
from utils.meeting_id import generate_meeting_id


def _unique_meeting_id(db: Session) -> str:
    while True:
        meeting_id = generate_meeting_id()
        exists = db.scalar(select(Meeting).where(Meeting.meeting_id == meeting_id))
        if not exists:
            return meeting_id


def create_instant_meeting(db: Session, payload: InstantMeetingCreate) -> Meeting:
    meeting_id = _unique_meeting_id(db)
    meeting = Meeting(
        meeting_id=meeting_id,
        title=payload.title,
        description="Instant meeting room",
        host_name=payload.host_name,
        status="live",
        meeting_type="instant",
        start_time=datetime.utcnow(),
        duration=60,
        invite_link=generate_invite_link(meeting_id),
    )
    db.add(meeting)
    db.commit()
    db.refresh(meeting)
    return meeting


def create_scheduled_meeting(db: Session, payload: ScheduledMeetingCreate) -> Meeting:
    meeting_id = _unique_meeting_id(db)
    meeting = Meeting(
        meeting_id=meeting_id,
        title=payload.title,
        description=payload.description,
        host_name=payload.host_name,
        status="scheduled",
        meeting_type="scheduled",
        start_time=payload.start_time,
        duration=payload.duration,
        invite_link=generate_invite_link(meeting_id),
    )
    db.add(meeting)
    db.commit()
    db.refresh(meeting)
    return meeting


def get_meeting(db: Session, meeting_id: str) -> Meeting | None:
    return db.scalar(
        select(Meeting)
        .options(selectinload(Meeting.participants))
        .where(Meeting.meeting_id == meeting_id)
    )


def get_upcoming_meetings(db: Session) -> list[Meeting]:
    now = datetime.utcnow()
    return list(
        db.scalars(
            select(Meeting)
            .where(Meeting.start_time >= now, Meeting.status != "ended")
            .order_by(Meeting.start_time.asc())
            .limit(12)
        )
    )


def get_recent_meetings(db: Session) -> list[Meeting]:
    now = datetime.utcnow()
    return list(
        db.scalars(
            select(Meeting)
            .where((Meeting.start_time < now) | (Meeting.status == "ended"))
            .order_by(Meeting.start_time.desc())
            .limit(12)
        )
    )


def end_meeting(db: Session, meeting: Meeting) -> Meeting:
    meeting.status = "ended"
    db.commit()
    db.refresh(meeting)
    return meeting


def seed_meeting(db: Session, title: str, offset_days: int, duration: int, meeting_type: str) -> Meeting:
    meeting_id = _unique_meeting_id(db)
    start = datetime.utcnow() + timedelta(days=offset_days)
    status = "scheduled" if offset_days >= 0 else "ended"
    meeting = Meeting(
        meeting_id=meeting_id,
        title=title,
        description=f"{title} agenda and collaboration session.",
        host_name="Surya",
        status=status,
        meeting_type=meeting_type,
        start_time=start,
        duration=duration,
        invite_link=generate_invite_link(meeting_id),
    )
    db.add(meeting)
    return meeting
