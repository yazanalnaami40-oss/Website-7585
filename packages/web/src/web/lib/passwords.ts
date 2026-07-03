// Per-account password storage in localStorage
// Key format: `pwd_${email}`

const DEFAULT_STAFF_PASSWORD = "Staff123";
const DEFAULT_STUDENT_PASSWORD = "student123";
const DEFAULT_PARENT_PASSWORD = "parent123";

export function getDefaultPassword(role: "staff" | "student" | "parent"): string {
  if (role === "staff") return DEFAULT_STAFF_PASSWORD;
  if (role === "student") return DEFAULT_STUDENT_PASSWORD;
  return DEFAULT_PARENT_PASSWORD;
}

function storageKey(email: string) {
  return `pwd_${email.toLowerCase()}`;
}

/** Get the current password for an account. Falls back to role default if never changed. */
export function getPassword(email: string, role: "staff" | "student" | "parent"): string {
  return localStorage.getItem(storageKey(email)) ?? getDefaultPassword(role);
}

/** Save a new password for an account. */
export function setPassword(email: string, newPassword: string): void {
  localStorage.setItem(storageKey(email), newPassword);
}

/** Check if entered password matches stored password for this account. */
export function checkPassword(email: string, role: "staff" | "student" | "parent", entered: string): boolean {
  const stored = getPassword(email, role);
  return stored === entered;
}
