"use client";

import { useMeetings } from "@/hooks/useMeetings";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { UpcomingMeetings } from "@/components/dashboard/UpcomingMeetings";
import { RecentMeetings } from "@/components/dashboard/RecentMeetings";

export default function DashboardPage() {
  const { upcoming, recent, loading } = useMeetings();

  return (
    <div className="min-h-screen bg-zoom-page">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:px-8">
          <section className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-950">Good afternoon, Surya</h1>
              <p className="mt-1 text-sm text-gray-600">Start, join, or schedule a secure video meeting.</p>
            </div>
            <div className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-soft">
              {new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date())}
            </div>
          </section>
          <QuickActions />
          <UpcomingMeetings meetings={upcoming} loading={loading} />
          <RecentMeetings meetings={recent} />
        </main>
      </div>
    </div>
  );
}
