"use client";

import { MonitorUp, PhoneOff, Users, Video, VideoOff, Mic, MicOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { meetingService } from "@/services/meetingService";

export function MeetingControls({ meetingId, participantId }: { meetingId: string; participantId?: number }) {
  const router = useRouter();
  const [muted, setMuted] = useState(true);
  const [camera, setCamera] = useState(true);

  async function leave() {
    if (participantId) await meetingService.leaveMeeting(participantId);
    router.push("/");
  }

  async function end() {
    await meetingService.endMeeting(meetingId);
    router.push("/");
  }

  return (
    <footer className="flex min-h-20 flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-zoom-room px-4 py-3 text-white">
      <Button variant="dark" onClick={() => setMuted((value) => !value)}>{muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}{muted ? "Unmute" : "Mute"}</Button>
      <Button variant="dark" onClick={() => setCamera((value) => !value)}>{camera ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}{camera ? "Stop Video" : "Start Video"}</Button>
      <Button variant="dark"><MonitorUp className="h-4 w-4" /> Share</Button>
      <Button variant="dark"><Users className="h-4 w-4" /> Participants</Button>
      <Button variant="danger" onClick={leave}><PhoneOff className="h-4 w-4" /> Leave</Button>
      <Button variant="danger" onClick={end}>End</Button>
    </footer>
  );
}
