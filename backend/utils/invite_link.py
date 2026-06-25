from core.config import get_settings


def generate_invite_link(meeting_id: str) -> str:
    settings = get_settings()
    return f"{settings.frontend_url.rstrip('/')}/join?meetingId={meeting_id}"
