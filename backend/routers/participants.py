from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from core.database import get_db
from schemas.participant import ParticipantRead
from services.participant_service import get_participant, mark_left

router = APIRouter(prefix="/participants", tags=["participants"])


@router.patch("/{participant_id}/leave", response_model=ParticipantRead)
def leave_meeting(participant_id: int, db: Session = Depends(get_db)):
    participant = get_participant(db, participant_id)
    if not participant:
        raise HTTPException(status_code=404, detail="Participant not found")
    return mark_left(db, participant)
