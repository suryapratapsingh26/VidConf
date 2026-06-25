import { Radio } from "lucide-react";
import type { Meeting } from "@/types/meeting";

export function MeetingHeader({ meeting }: { meeting: Meeting }) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-white/10 bg-zoom-room px-4 text-white">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{meeting.title}</p>
        <p className="text-xs text-gray-400">{meeting.meeting_id}</p>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold">
        <Radio className="h-3.5 w-3.5" /> Recording
      </div>
    </header>
  );
}
