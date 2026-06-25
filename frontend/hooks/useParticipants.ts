"use client";

import { useCallback, useEffect, useState } from "react";
import { meetingService } from "@/services/meetingService";
import type { Participant } from "@/types/participant";

export function useParticipants(meetingId: string) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshParticipants = useCallback(async () => {
    setLoading(true);
    try {
      setParticipants(await meetingService.getParticipants(meetingId));
    } finally {
      setLoading(false);
    }
  }, [meetingId]);

  useEffect(() => {
    void refreshParticipants();
    const timer = window.setInterval(refreshParticipants, 8000);
    return () => window.clearInterval(timer);
  }, [refreshParticipants]);

  return { participants, loading, refreshParticipants };
}
