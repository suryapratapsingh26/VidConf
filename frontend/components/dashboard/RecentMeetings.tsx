import { EmptyState } from "@/components/common/EmptyState";
import { MeetingCard } from "@/components/dashboard/MeetingCard";
import type { Meeting } from "@/types/meeting";

export function RecentMeetings({ meetings }: { meetings: Meeting[] }) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Meetings</h2>
      {meetings.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {meetings.map((meeting) => <MeetingCard key={meeting.meeting_id} meeting={meeting} />)}
        </div>
      ) : (
        <EmptyState title="No recent meetings" message="Ended and previous meetings will be listed here." />
      )}
    </section>
  );
}
