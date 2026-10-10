export type Timestamp = { toDate: () => Date };

export interface MessageDoc {
  id: string;
  name?: string;
  email?: string;
  service?: string;
  message?: string;
  status?: string;
  timestamp?: Timestamp;
}

export interface ScheduleDoc {
  id: string;
  name?: string;
  email?: string;
  date?: string;
  time?: string;
  videoPlatform?: string;
  status?: string;
  timestamp?: Timestamp;
}

export interface ApplicationDoc {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  position?: string;
  experience?: string;
  cvLink?: string;
  portfolioLink?: string;
  timestamp?: Timestamp;
}

export type AnyDoc = MessageDoc & ScheduleDoc & ApplicationDoc;
export type TabKey = "messages" | "schedules" | "applications";

export interface DeleteTarget {
  ids: string[];
  type: "message" | "schedule" | "application";
  title?: string;
}
