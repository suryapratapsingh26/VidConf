"use client";

import { Clock, Copy, RotateCcw, Video } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import type { Meeting } from "@/types/meeting";
import { formatDate, formatDuration } from "@/utils/formatDate";

export function MeetingCard({ meeting }: { meeting: Meeting }) {
  const [copied, setCopied] = useState(false);
  const isEnded = meeting.status === "ended";

  async function copyInvite() {
    await navigator.clipboard.writeText(meeting.invite_link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-900">{meeting.title}</p>
          <p className="mt-1 text-sm text-gray-500">{meeting.meeting_id}</p>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-zoom-blue">{meeting.status}</span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
        <Clock className="h-4 w-4" />
        {formatDate(meeting.start_time)} · {formatDuration(meeting.duration)}
      </div>
      <p className="mt-3 truncate rounded-md bg-gray-50 px-3 py-2 text-xs text-gray-500">{meeting.invite_link}</p>
      {copied && <p className="mt-2 text-xs font-semibold text-zoom-blue">Invite link copied</p>}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button
          className="flex-1"
          variant={isEnded ? "secondary" : "primary"}
          onClick={() => window.location.assign(isEnded ? "/schedule" : `/meeting/${meeting.meeting_id}`)}
        >
          {isEnded ? <RotateCcw className="h-4 w-4" /> : <Video className="h-4 w-4" />}
          {isEnded ? "Recreate Meeting" : "Start"}
        </Button>
        <Button variant="secondary" className="flex-1" aria-label="Copy invite" onClick={copyInvite}>
          <Copy className="h-4 w-4" /> Copy Invite
        </Button>
      </div>
    </Card>
  );
}
