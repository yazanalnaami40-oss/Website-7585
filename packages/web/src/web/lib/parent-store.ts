// Parent account registry — persisted in localStorage

export interface ParentAccount {
  email: string;
  name: string;
  registeredAt: string;
  linkedChildren: string[]; // student emails
}

const KEY = "sh_parents";

function getAll(): Record<string, ParentAccount> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function saveAll(data: Record<string, ParentAccount>): void {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function getParent(email: string): ParentAccount | undefined {
  return getAll()[email.toLowerCase()];
}

export function parentExists(email: string): boolean {
  return !!getParent(email);
}

export function registerParent(parent: ParentAccount): void {
  const all = getAll();
  const key = parent.email.toLowerCase();
  if (all[key]) return; // no duplicates
  all[key] = parent;
  saveAll(all);
}

export function linkChildToParent(parentEmail: string, childEmail: string): void {
  const all = getAll();
  const key = parentEmail.toLowerCase();
  if (!all[key]) return;
  const child = childEmail.toLowerCase();
  if (!all[key].linkedChildren.includes(child)) {
    all[key].linkedChildren.push(child);
    saveAll(all);
  }
}

export function unlinkChildFromParent(parentEmail: string, childEmail: string): void {
  const all = getAll();
  const key = parentEmail.toLowerCase();
  if (!all[key]) return;
  all[key].linkedChildren = all[key].linkedChildren.filter(e => e !== childEmail.toLowerCase());
  saveAll(all);
}

export function getLinkedChildren(parentEmail: string): string[] {
  return getParent(parentEmail)?.linkedChildren ?? [];
}
