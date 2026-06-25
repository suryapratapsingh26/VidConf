"use client";

import { Copy } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/common/Button";
import { Input, Textarea } from "@/components/common/Input";
import { useMeetingContext } from "@/context/MeetingContext";
import { useUser } from "@/context/UserContext";
import type { MeetingCreateResponse } from "@/types/meeting";

export function ScheduleMeetingModal({ onScheduled }: { onScheduled?: () => void }) {
  const { scheduleMeeting } = useMeetingContext();
  const { displayName } = useUser();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(30);
  const [loading, setLoading] = useState(false);
  const [scheduledMeeting, setScheduledMeeting] = useState<MeetingCreateResponse | null>(null);
  const [copied, setCopied] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setCopied(false);
    try {
      const response = await scheduleMeeting({
        title,
        description,
        host_name: displayName,
        start_time: new Date(`${date}T${time}`).toISOString(),
        duration
      });
      setScheduledMeeting(response);
      setTitle("");
      setDescription("");
      setDate("");
      setTime("");
      setDuration(30);
      onScheduled?.();
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    if (!scheduledMeeting) return;
    await navigator.clipboard.writeText(scheduledMeeting.invite_link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={submit} className="grid gap-4">
        <Input label="Title" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <Textarea label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
          <Input label="Time" type="time" value={time} onChange={(event) => setTime(event.target.value)} required />
        </div>
        <Input label="Duration minutes" type="number" min={5} max={1440} value={duration} onChange={(event) => setDuration(Number(event.target.value))} required />
        <Button disabled={loading}>{loading ? "Scheduling..." : "Schedule Meeting"}</Button>
      </form>

      {scheduledMeeting && (
        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
          <p className="font-semibold text-gray-950">Meeting Scheduled Successfully</p>
          <p className="mt-3 text-sm font-medium text-gray-600">Meeting ID</p>
          <p className="mt-1 text-lg font-bold text-gray-950">{scheduledMeeting.meeting_id}</p>
          <p className="mt-3 break-all text-sm text-gray-600">{scheduledMeeting.invite_link}</p>
          {copied && <p className="mt-2 text-sm font-semibold text-zoom-blue">Link copied</p>}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" className="flex-1" onClick={copyLink}>
              <Copy className="h-4 w-4" /> Copy Link
            </Button>
            <Button className="flex-1" onClick={() => window.location.assign(`/meeting/${scheduledMeeting.meeting_id}`)}>
              Start Meeting
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
