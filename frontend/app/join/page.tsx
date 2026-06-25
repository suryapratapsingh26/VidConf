"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/common/Card";
import { Navbar } from "@/components/layout/Navbar";
import { JoinMeetingModal } from "@/components/modals/JoinMeetingModal";

function JoinContent() {
  const searchParams = useSearchParams();
  const meetingId = searchParams.get("meetingId") ?? "";

  return (
    <Card className="mx-auto w-full max-w-lg p-6">
      <h1 className="text-2xl font-semibold text-gray-950">Join Meeting</h1>
      <p className="mt-2 text-sm text-gray-600">Enter a meeting ID or invite link and your display name to continue.</p>
      <div className="mt-6">
        <JoinMeetingModal initialMeetingId={meetingId} />
      </div>
    </Card>
  );
}

export default function JoinPage() {
  return (
    <div className="min-h-screen bg-zoom-page">
      <Navbar />
      <main className="px-4 py-10">
        <Suspense fallback={null}>
          <JoinContent />
        </Suspense>
      </main>
    </div>
  );
}
