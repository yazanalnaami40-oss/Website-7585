// Events — persisted in localStorage

export interface Event {
  id: number;
  title: string;
  type: string;
  date: string;
  location: string;
}

const KEY = "sh_events";

function getAll(): Event[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function saveAll(events: Event[]): void {
  localStorage.setItem(KEY, JSON.stringify(events));
}

export function getAllEvents(): Event[] {
  return getAll();
}

export function addEvent(event: Omit<Event, "id">): void {
  const events = getAll();
  events.push({ ...event, id: Date.now() });
  saveAll(events);
}

export function deleteEvent(id: number): void {
  const events = getAll();
  saveAll(events.filter(e => e.id !== id));
}
