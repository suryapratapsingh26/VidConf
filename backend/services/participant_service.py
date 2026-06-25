from datetime import datetime
from sqlalchemy import select
from sqlalchemy.orm import Session

from models.participant import Participant
from schemas.participant import ParticipantCreate


def add_participant(db: Session, meeting_id: str, payload: ParticipantCreate) -> Participant:
    participant = Participant(
        meeting_id=meeting_id,
        display_name=payload.display_name,
        is_host=payload.is_host,
    )
    db.add(participant)
    db.commit()
    db.refresh(participant)
    return participant


def list_participants(db: Session, meeting_id: str) -> list[Participant]:
    return list(
        db.scalars(
            select(Participant)
            .where(Participant.meeting_id == meeting_id)
            .order_by(Participant.joined_at.desc())
        )
    )


def mark_left(db: Session, participant: Participant) -> Participant:
    participant.left_at = datetime.utcnow()
    db.commit()
    db.refresh(participant)
    return participant


def get_participant(db: Session, participant_id: int) -> Participant | None:
    return db.get(Participant, participant_id)
