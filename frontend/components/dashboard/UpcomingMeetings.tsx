import { EmptyState } from "@/components/common/EmptyState";
import { Loader } from "@/components/common/Loader";
import { MeetingCard } from "@/components/dashboard/MeetingCard";
import type { Meeting } from "@/types/meeting";

export function UpcomingMeetings({ meetings, loading }: { meetings: Meeting[]; loading: boolean }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Upcoming Meetings</h2>
        <a href="/schedule" className="text-sm font-semibold text-zoom-blue">Schedule</a>
      </div>
      {loading ? (
        <div className="grid min-h-40 place-items-center"><Loader /></div>
      ) : meetings.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {meetings.map((meeting) => <MeetingCard key={meeting.meeting_id} meeting={meeting} />)}
        </div>
      ) : (
        <EmptyState title="No upcoming meetings" message="Scheduled meetings will appear here as soon as they are created." />
      )}
    </section>
  );
}
