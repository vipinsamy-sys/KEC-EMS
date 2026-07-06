import { Event, EventStatus, Role } from "../data/static";

interface ApiEvent {
  id: number;
  title: string;
  description: string;
  club_id: number;
  venue: string;
  date_time: string;
  created_by: number;
  created_at: string;
  club: {
    id: number;
    name: string;
    description: string | null;
    banner_url: string | null;
  };
}

function determineStatus(dateTimeStr: string): EventStatus {
  const d = new Date(dateTimeStr);
  const now = new Date();
  const eventDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (eventDay.getTime() === today.getTime()) return "ongoing";
  return eventDay > today ? "upcoming" : "past";
}

function formatDate(dateTimeStr: string): string {
  const d = new Date(dateTimeStr);
  return [
    String(d.getDate()).padStart(2, "0"),
    String(d.getMonth() + 1).padStart(2, "0"),
    d.getFullYear(),
  ].join("-");
}

function formatTime(dateTimeStr: string): string {
  const d = new Date(dateTimeStr);
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${m} ${ampm}`;
}

function toFrontendEvent(apiEvent: ApiEvent): Event {
  return {
    id: String(apiEvent.id),
    clubId: String(apiEvent.club_id),
    title: apiEvent.title,
    description: apiEvent.description,
    venue: apiEvent.venue,
    date: formatDate(apiEvent.date_time),
    time: formatTime(apiEvent.date_time),
    maxParticipants: 0,
    points: 0,
    status: determineStatus(apiEvent.date_time),
    bannerImage: "",
    approved: true,
    createdBy: "faculty" as Role,
    tags: [],
    registrationDeadline: "",
    club: {
      id: apiEvent.club.id,
      name: apiEvent.club.name,
      description: apiEvent.club.description,
      banner_url: apiEvent.club.banner_url,
    },
  };
}

export async function fetchAllEvents(): Promise<Event[]> {
  const res = await fetch("/events");
  if (!res.ok) throw new Error(`Failed to fetch events: ${res.status}`);
  const data = await res.json();
  return (data.events as ApiEvent[]).map(toFrontendEvent);
}

export async function fetchEventById(id: string): Promise<Event | null> {
  const all = await fetchAllEvents();
  return all.find((e) => e.id === id) ?? null;
}
