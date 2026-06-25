import { api } from "./api";
import type { InstantMeetingPayload, Meeting, MeetingCreateResponse, MeetingDetail, ScheduleMeetingPayload } from "@/types/meeting";
import type { JoinMeetingPayload, Participant } from "@/types/participant";

export const meetingService = {
  async createInstantMeeting(payload: InstantMeetingPayload = {}) {
    const { data } = await api.post<MeetingCreateResponse>("/meetings/instant", payload);
    return data;
  },
  async scheduleMeeting(payload: ScheduleMeetingPayload) {
    const { data } = await api.post<MeetingCreateResponse>("/schedule", payload);
    return data;
  },
  async getUpcomingMeetings() {
    const { data } = await api.get<Meeting[]>("/meetings/upcoming");
    return data;
  },
  async getRecentMeetings() {
    const { data } = await api.get<Meeting[]>("/meetings/recent");
    return data;
  },
  async getMeeting(meetingId: string) {
    const { data } = await api.get<MeetingDetail>(`/meetings/${meetingId}`);
    return data;
  },
  async joinMeeting(meetingId: string, payload: JoinMeetingPayload) {
    const { data } = await api.post<Participant>(`/meetings/${meetingId}/join`, payload);
    return data;
  },
  async getParticipants(meetingId: string) {
    const { data } = await api.get<Participant[]>(`/meetings/${meetingId}/participants`);
    return data;
  },
  async leaveMeeting(participantId: number) {
    const { data } = await api.patch<Participant>(`/participants/${participantId}/leave`);
    return data;
  },
  async endMeeting(meetingId: string) {
    const { data } = await api.patch<Meeting>(`/meetings/${meetingId}/end`);
    return data;
  }
};
