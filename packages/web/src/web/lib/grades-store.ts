// Grades & attendance store — persisted in localStorage
// Keyed by student email. Staff writes, student reads.

export const SUBJECTS = [
  "English Language Arts",
  "Mathematics",
  "Social Studies",
  "Science",
  "Physical Education",
] as const;

export type Subject = typeof SUBJECTS[number];

export type LetterGrade = "A+" | "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D" | "F" | "—";

export interface SubjectGrade {
  subject: Subject;
  grade: LetterGrade;
  percent: string; // e.g. "92" or ""
  comment: string;
}

export interface AttendanceRecord {
  present: number;
  absent: number;
  late: number;
}

export interface StudentGrades {
  email: string;
  term: string;
  subjects: SubjectGrade[];
  attendance: AttendanceRecord;
  gpa: string; // auto-calculated, stored for display
}

const KEY = "sh_grades";

const GRADE_POINTS: Record<LetterGrade, number> = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D": 1.0, "F": 0.0, "—": 0,
};

export function calcGPA(subjects: SubjectGrade[]): string {
  const graded = subjects.filter(s => s.grade !== "—");
  if (graded.length === 0) return "—";
  const total = graded.reduce((sum, s) => sum + GRADE_POINTS[s.grade], 0);
  return (total / graded.length).toFixed(2);
}

function defaultSubjects(): SubjectGrade[] {
  return SUBJECTS.map(subject => ({ subject, grade: "—" as LetterGrade, percent: "", comment: "" }));
}

function defaultGrades(email: string): StudentGrades {
  return {
    email,
    term: "2025–2026",
    subjects: defaultSubjects(),
    attendance: { present: 0, absent: 0, late: 0 },
    gpa: "—",
  };
}

function getAllGrades(): Record<string, StudentGrades> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function saveAllGrades(data: Record<string, StudentGrades>): void {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function getStudentGrades(email: string): StudentGrades {
  const all = getAllGrades();
  const key = email.toLowerCase();
  return all[key] ?? defaultGrades(email);
}

export function saveStudentGrades(grades: StudentGrades): void {
  const all = getAllGrades();
  all[grades.email.toLowerCase()] = {
    ...grades,
    gpa: calcGPA(grades.subjects),
  };
  saveAllGrades(all);
}

export function ensureStudentGrades(email: string): void {
  const all = getAllGrades();
  if (!all[email.toLowerCase()]) {
    all[email.toLowerCase()] = defaultGrades(email);
    saveAllGrades(all);
  }
}
