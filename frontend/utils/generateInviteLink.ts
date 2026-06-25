export function generateInviteLink(meetingId: string) {
  if (typeof window === "undefined") return `/join?meetingId=${meetingId}`;
  return `${window.location.origin}/join?meetingId=${meetingId}`;
}
