export type Participant = {
  id: number;
  meeting_id: string;
  display_name: string;
  is_host: boolean;
  joined_at: string;
  left_at: string | null;
};

export type JoinMeetingPayload = {
  display_name: string;
  is_host?: boolean;
};
