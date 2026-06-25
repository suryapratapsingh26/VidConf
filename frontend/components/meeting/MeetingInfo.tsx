import { Copy } from "lucide-react";
import { Button } from "@/components/common/Button";
import type { Meeting } from "@/types/meeting";

export function MeetingInfo({ meeting }: { meeting: Meeting }) {
  return (
    <div className="absolute left-4 top-4 z-10 max-w-sm rounded-md bg-black/70 p-3 text-white backdrop-blur">
      <p className="text-sm font-semibold">{meeting.title}</p>
      <p className="mt-1 text-xs text-gray-300">{meeting.invite_link}</p>
      <Button variant="dark" className="mt-3 h-9" onClick={() => navigator.clipboard.writeText(meeting.invite_link)}>
        <Copy className="h-4 w-4" /> Copy invite
      </Button>
    </div>
  );
}
