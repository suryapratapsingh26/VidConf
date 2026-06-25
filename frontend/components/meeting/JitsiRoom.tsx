"use client";

import dynamic from "next/dynamic";
import { Loader } from "@/components/common/Loader";

const JitsiMeeting = dynamic(
  () => import("@jitsi/react-sdk").then((module) => module.JitsiMeeting),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full min-h-[520px] place-items-center bg-black">
        <Loader />
      </div>
    )
  }
);

export function JitsiRoom({ meetingId, displayName }: { meetingId: string; displayName: string }) {
  const emailName = displayName.replace(/\s+/g, ".").toLowerCase();

  return (
    <div className="jitsi-container h-full min-h-[520px] w-full bg-black">
      <JitsiMeeting
        domain="meet.jit.si"
        roomName={meetingId}
        userInfo={{ displayName, email: `${emailName}@zoom-clone.local` }}
        configOverwrite={{
          prejoinPageEnabled: false,
          startWithAudioMuted: true,
          startWithVideoMuted: false
        }}
        interfaceConfigOverwrite={{
          SHOW_JITSI_WATERMARK: false,
          SHOW_WATERMARK_FOR_GUESTS: false
        }}
        getIFrameRef={(iframeRef) => {
          iframeRef.style.height = "100%";
          iframeRef.style.width = "100%";
        }}
      />
    </div>
  );
}
