"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { meetingService } from "@/services/meetingService";
import type { Meeting, MeetingCreateResponse, ScheduleMeetingPayload } from "@/types/meeting";

type MeetingContextValue = {
  upcoming: Meeting[];
  recent: Meeting[];
  loading: boolean;
  refreshMeetings: () => Promise<void>;
  createInstantMeeting: (hostName: string) => Promise<MeetingCreateResponse>;
  scheduleMeeting: (payload: ScheduleMeetingPayload) => Promise<MeetingCreateResponse>;
};

const MeetingContext = createContext<MeetingContextValue | undefined>(undefined);

export function MeetingProvider({ children }: { children: React.ReactNode }) {
  const [upcoming, setUpcoming] = useState<Meeting[]>([]);
  const [recent, setRecent] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshMeetings = useCallback(async () => {
    setLoading(true);
    try {
      const [upcomingData, recentData] = await Promise.all([
        meetingService.getUpcomingMeetings(),
        meetingService.getRecentMeetings()
      ]);
      setUpcoming(upcomingData);
      setRecent(recentData);
    } finally {
      setLoading(false);
    }
  }, []);

  const createInstantMeeting = useCallback(async (hostName: string) => {
    const response = await meetingService.createInstantMeeting({ host_name: hostName, title: "Instant Meeting" });
    await refreshMeetings();
    return response;
  }, [refreshMeetings]);

  const scheduleMeeting = useCallback(async (payload: ScheduleMeetingPayload) => {
    const response = await meetingService.scheduleMeeting(payload);
    await refreshMeetings();
    return response;
  }, [refreshMeetings]);

  const value = useMemo(
    () => ({ upcoming, recent, loading, refreshMeetings, createInstantMeeting, scheduleMeeting }),
    [upcoming, recent, loading, refreshMeetings, createInstantMeeting, scheduleMeeting]
  );

  return <MeetingContext.Provider value={value}>{children}</MeetingContext.Provider>;
}

export function useMeetingContext() {
  const context = useContext(MeetingContext);
  if (!context) throw new Error("useMeetingContext must be used inside MeetingProvider");
  return context;
}
