"use client";

import { CalendarPlus, Plus, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card } from "@/components/common/Card";
import { CreateMeetingModal } from "@/components/modals/CreateMeetingModal";
import { useMeetingContext } from "@/context/MeetingContext";
import { useUser } from "@/context/UserContext";
import type { MeetingCreateResponse } from "@/types/meeting";

const actions = [
  { label: "New Meeting", icon: Plus, accent: "bg-zoom-orange", action: "new" },
  { label: "Join Meeting", icon: Users, accent: "bg-zoom-blue", action: "join" },
  { label: "Schedule Meeting", icon: CalendarPlus, accent: "bg-indigo-600", action: "schedule" }
];

export function QuickActions() {
  const router = useRouter();
  const { displayName } = useUser();
  const { createInstantMeeting } = useMeetingContext();
  const [createdMeeting, setCreatedMeeting] = useState<MeetingCreateResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAction(action: string) {
    if (action === "join") router.push("/join");
    if (action === "schedule") router.push("/schedule");
    if (action === "new") {
      setLoading(true);
      try {
        setCreatedMeeting(await createInstantMeeting(displayName));
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => (
          <Card key={action.label} className="p-5">
            <button className="flex w-full items-center gap-4 text-left" onClick={() => handleAction(action.action)} disabled={loading}>
              <span className={`grid h-12 w-12 place-items-center rounded-lg text-white ${action.accent}`}>
                <action.icon className="h-6 w-6" />
              </span>
              <span className="font-semibold text-gray-900">{action.label}</span>
            </button>
          </Card>
        ))}
      </section>
      <CreateMeetingModal
        meeting={createdMeeting}
        onClose={() => setCreatedMeeting(null)}
        onStart={() => createdMeeting && router.push(`/meeting/${createdMeeting.meeting_id}?name=${encodeURIComponent(displayName)}`)}
      />
    </>
  );
}
