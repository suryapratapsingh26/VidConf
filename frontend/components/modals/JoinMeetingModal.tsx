"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { meetingService } from "@/services/meetingService";

function extractMeetingId(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  try {
    const url = new URL(trimmed);
    const fromQuery = url.searchParams.get("meetingId");
    if (fromQuery) return fromQuery.trim();
    const pathMatch = url.pathname.match(/\/meeting\/([^/]+)/);
    if (pathMatch?.[1]) return decodeURIComponent(pathMatch[1]);
  } catch {
    return trimmed;
  }

  return trimmed;
}

export function JoinMeetingModal({ initialMeetingId = "" }: { initialMeetingId?: string }) {
  const router = useRouter();
  const [meetingInput, setMeetingInput] = useState(initialMeetingId);
  const [displayName, setDisplayName] = useState("Surya");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const meetingId = extractMeetingId(meetingInput);
    setError("");
    setLoading(true);
    try {
      await meetingService.getMeeting(meetingId);
      await meetingService.joinMeeting(meetingId, { display_name: displayName.trim() || "Guest" });
      router.push(`/meeting/${meetingId}?name=${encodeURIComponent(displayName.trim() || "Guest")}`);
    } catch {
      setError("Meeting not found or no longer available.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <Input
        label="Meeting ID or Invite Link"
        value={meetingInput}
        onChange={(event) => setMeetingInput(event.target.value)}
        placeholder="123-4567-890 or https://..."
        required
      />
      <Input label="Display name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} required />
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
      <Button disabled={loading}>{loading ? "Joining..." : "Join Meeting"}</Button>
    </form>
  );
}
