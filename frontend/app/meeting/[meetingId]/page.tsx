"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Loader } from "@/components/common/Loader";
import { MeetingControls } from "@/components/meeting/MeetingControls";
import { MeetingHeader } from "@/components/meeting/MeetingHeader";
import { MeetingInfo } from "@/components/meeting/MeetingInfo";
import { JitsiRoom } from "@/components/meeting/JitsiRoom";
import { ParticipantList } from "@/components/meeting/ParticipantList";
import { useParticipants } from "@/hooks/useParticipants";
import { meetingService } from "@/services/meetingService";
import type { MeetingDetail } from "@/types/meeting";
import type { Participant } from "@/types/participant";

function MeetingRoom() {
  const params = useParams<{ meetingId: string }>();
  const searchParams = useSearchParams();
  const meetingId = params.meetingId;
  const displayName = searchParams.get("name") ?? "Guest";
  const [meeting, setMeeting] = useState<MeetingDetail | null>(null);
  const [participant, setParticipant] = useState<Participant | undefined>();
  const [error, setError] = useState("");
  const { participants } = useParticipants(meetingId);

  useEffect(() => {
    let active = true;
    async function loadMeeting() {
      try {
        const meetingData = await meetingService.getMeeting(meetingId);
        const participantData = await meetingService.joinMeeting(meetingId, { display_name: displayName });
        if (active) {
          setMeeting(meetingData);
          setParticipant(participantData);
        }
      } catch {
        if (active) setError("Meeting not found or no longer available.");
      }
    }
    void loadMeeting();
    return () => {
      active = false;
    };
  }, [meetingId, displayName]);

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-zoom-room p-4 text-white">
        <div className="rounded-lg bg-white p-6 text-gray-900 shadow-soft">
          <h1 className="text-xl font-semibold">Unable to open meeting</h1>
          <p className="mt-2 text-sm text-gray-600">{error}</p>
          <a className="mt-4 inline-flex rounded-md bg-zoom-blue px-4 py-2 text-sm font-semibold text-white" href="/join">Try another meeting</a>
        </div>
      </div>
    );
  }

  if (!meeting) {
    return <div className="grid min-h-screen place-items-center bg-zoom-room"><Loader /></div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-zoom-room">
      <MeetingHeader meeting={meeting} />
      <main className="flex min-h-0 flex-1">
        <section className="relative min-w-0 flex-1">
          <MeetingInfo meeting={meeting} />
          <JitsiRoom meetingId={meetingId} displayName={displayName} />
        </section>
        <ParticipantList participants={participants} />
      </main>
      <MeetingControls meetingId={meetingId} participantId={participant?.id} />
    </div>
  );
}

export default function MeetingPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-zoom-room"><Loader /></div>}>
      <MeetingRoom />
    </Suspense>
  );
}
