import type { Participant } from "./participant";

export type Meeting = {
  id: number;
  meeting_id: string;
  title: string;
  description: string | null;
  host_name: string;
  status: "scheduled" | "live" | "ended";
  meeting_type: "scheduled" | "instant";
  start_time: string;
  duration: number;
  invite_link: string;
  created_at: string;
};

export type MeetingDetail = Meeting & {
  participants: Participant[];
};

export type MeetingCreateResponse = {
  meeting_id: string;
  invite_link: string;
  meeting_details: Meeting;
};

export type InstantMeetingPayload = {
  host_name?: string;
  title?: string;
};

export type ScheduleMeetingPayload = {
  title: string;
  description?: string;
  host_name?: string;
  start_time: string;
  duration: number;
};
