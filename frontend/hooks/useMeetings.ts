"use client";

import { useEffect } from "react";
import { useMeetingContext } from "@/context/MeetingContext";

export function useMeetings() {
  const context = useMeetingContext();
  const { refreshMeetings } = context;

  useEffect(() => {
    void refreshMeetings();
  }, [refreshMeetings]);

  return context;
}
