from sqlalchemy import select
from sqlalchemy.orm import Session

from models.meeting import Meeting
from services.meeting_service import seed_meeting


def seed_database(db: Session) -> None:
    existing = db.scalar(select(Meeting).limit(1))
    if existing:
        return

    seeds = [
        ("Product Sync", 1, 45, "scheduled"),
        ("Design Critique", 2, 60, "scheduled"),
        ("Customer Review", 5, 30, "scheduled"),
        ("Sprint Planning", -1, 60, "scheduled"),
        ("Marketing Standup", -3, 30, "instant"),
        ("Engineering Retro", -7, 45, "scheduled"),
    ]
    for title, offset, duration, meeting_type in seeds:
        seed_meeting(db, title, offset, duration, meeting_type)
    db.commit()
