import { Card } from "@/components/common/Card";
import { Navbar } from "@/components/layout/Navbar";
import { ScheduleMeetingModal } from "@/components/modals/ScheduleMeetingModal";

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-zoom-page">
      <Navbar />
      <main className="px-4 py-10">
        <Card className="mx-auto w-full max-w-2xl p-6">
          <h1 className="text-2xl font-semibold text-gray-950">Schedule Meeting</h1>
          <p className="mt-2 text-sm text-gray-600">Create a future meeting and share the invite link with participants.</p>
          <div className="mt-6">
            <ScheduleMeetingModal />
          </div>
        </Card>
      </main>
    </div>
  );
}
