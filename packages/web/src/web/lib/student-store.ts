// Shared student registry — persisted in localStorage
// All registered students live here so both staff and student portals share the same data.

export interface StudentAccount {
  email: string;
  name: string;
  grade: string; // e.g. "Grade 3"
  registeredAt: string; // ISO date string
}

const KEY = "sh_students";

export function getStudents(): StudentAccount[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function getStudent(email: string): StudentAccount | undefined {
  return getStudents().find(s => s.email.toLowerCase() === email.toLowerCase());
}

export function registerStudent(student: StudentAccount): void {
  const list = getStudents();
  // Prevent duplicate
  if (list.find(s => s.email.toLowerCase() === student.email.toLowerCase())) return;
  list.push(student);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function studentExists(email: string): boolean {
  return getStudents().some(s => s.email.toLowerCase() === email.toLowerCase());
}
