// Contact messages — persisted in localStorage

export interface ContactMessage {
  id: number;
  from: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
  replies: ContactReply[];
}

export interface ContactReply {
  id: number;
  from: string; // staff name
  replyEmail: string; // staff email
  message: string;
  date: string;
  sentToUser: boolean; // was email sent to contact?
}

const KEY = "sh_messages";

function getAll(): ContactMessage[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function saveAll(messages: ContactMessage[]): void {
  localStorage.setItem(KEY, JSON.stringify(messages));
}

export function getAllMessages(): ContactMessage[] {
  return getAll();
}

export function getMessage(id: number): ContactMessage | undefined {
  return getAll().find(m => m.id === id);
}

export function addMessage(msg: Omit<ContactMessage, "id" | "read" | "replies">): void {
  const messages = getAll();
  messages.push({
    ...msg,
    id: Date.now(),
    read: false,
    replies: [],
  });
  saveAll(messages);
}

export function markAsRead(id: number): void {
  const messages = getAll();
  const msg = messages.find(m => m.id === id);
  if (msg) {
    msg.read = true;
    saveAll(messages);
  }
}

export function deleteMessage(id: number): void {
  const messages = getAll();
  saveAll(messages.filter(m => m.id !== id));
}

export function addReply(messageId: number, reply: Omit<ContactReply, "id">): void {
  const messages = getAll();
  const msg = messages.find(m => m.id === messageId);
  if (msg) {
    msg.replies.push({ ...reply, id: Date.now() });
    saveAll(messages);
  }
}

export function markReplySent(messageId: number, replyId: number): void {
  const messages = getAll();
  const msg = messages.find(m => m.id === messageId);
  if (msg) {
    const reply = msg.replies.find(r => r.id === replyId);
    if (reply) {
      reply.sentToUser = true;
      saveAll(messages);
    }
  }
}
