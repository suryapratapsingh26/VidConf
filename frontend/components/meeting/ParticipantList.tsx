import { UserRound } from "lucide-react";
import type { Participant } from "@/types/participant";

export function ParticipantList({ participants }: { participants: Participant[] }) {
  return (
    <aside className="hidden w-80 border-l border-white/10 bg-[#242424] p-4 text-white xl:block">
      <h2 className="font-semibold">Participants ({participants.length})</h2>
      <div className="mt-4 grid gap-2">
        {participants.map((participant) => (
          <div key={participant.id} className="flex items-center gap-3 rounded-md bg-white/5 p-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-zoom-blue">
              <UserRound className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{participant.display_name}</p>
              <p className="text-xs text-gray-400">{participant.left_at ? "Left" : participant.is_host ? "Host" : "In meeting"}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
