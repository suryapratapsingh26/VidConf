"use client";

import { Copy, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import type { MeetingCreateResponse } from "@/types/meeting";

export function CreateMeetingModal({ meeting, onClose, onStart }: { meeting: MeetingCreateResponse | null; onClose: () => void; onStart: () => void }) {
  const [copied, setCopied] = useState(false);

  if (!meeting) return null;

  async function copyLink() {
    if (!meeting) return;
    await navigator.clipboard.writeText(meeting.invite_link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <Card className="w-full max-w-md p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Meeting ready</h2>
          <button className="grid h-9 w-9 place-items-center rounded-md hover:bg-gray-100" onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 rounded-md bg-gray-50 p-4">
          <p className="text-sm font-medium text-gray-500">Meeting ID</p>
          <p className="mt-1 text-xl font-bold text-gray-900">{meeting.meeting_id}</p>
          <p className="mt-3 break-all text-sm text-gray-600">{meeting.invite_link}</p>
        </div>
        {copied && <p className="mt-3 rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-zoom-blue">Link copied</p>}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button variant="secondary" className="flex-1" onClick={copyLink}>
            <Copy className="h-4 w-4" /> Copy link
          </Button>
          <Button className="flex-1" onClick={onStart}>Start Meeting</Button>
        </div>
      </Card>
    </div>
  );
}
