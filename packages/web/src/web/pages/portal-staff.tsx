import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../lib/auth-context";
import ChangePasswordModal from "../components/ChangePasswordModal";
import {
  LayoutDashboard, Newspaper, Calendar, Users, MessageSquare,
  Globe, LogOut, ChevronRight, Plus, X, Settings, GraduationCap, Mail
} from "lucide-react";
import { getStudents, type StudentAccount } from "../lib/student-store";
import {
  getStudentGrades, saveStudentGrades, calcGPA, SUBJECTS,
  type StudentGrades, type LetterGrade, type SubjectGrade
} from "../lib/grades-store";
import { getAllNews, addNews, deleteNews, type NewsPost } from "../lib/news-store";
import { getAllEvents, addEvent, deleteEvent, type Event } from "../lib/events-store";
import { getAllMessages, addMessage, markAsRead, deleteMessage, addReply, markReplySent, type ContactMessage } from "../lib/messages-store";

type Section = "dashboard" | "news" | "events" | "staff-dir" | "contact-inbox" | "grades" | "settings";

const NAVY = "#0A192F";
const GOLD = "#B38B4D";

const navItems = [
  { id: "dashboard" as Section, label: "Dashboard", icon: LayoutDashboard },
  { id: "news" as Section, label: "News & Posts", icon: Newspaper },
  { id: "events" as Section, label: "Events", icon: Calendar },
  { id: "staff-dir" as Section, label: "Staff Directory", icon: Users },
  { id: "contact-inbox" as Section, label: "Contact Inbox", icon: MessageSquare },
  { id: "grades" as Section, label: "Grades", icon: GraduationCap },
  { id: "settings" as Section, label: "Settings", icon: Settings },
];

const mockStaff = [
  { name: "Dr. Chris Hubert", title: "Superintendent", dept: "Administration" },
  { name: "Mr. Johnson", title: "Principal", dept: "Administration" },
  { name: "Mr. Solomon", title: "Vice Principal", dept: "Administration" },
  { name: "Mr. John Doe", title: "Board Member & Community Manager", dept: "Administration" },
  { name: "Dr. Leon Jackson", title: "Board Member", dept: "Administration" },
  { name: "Mr. Smith", title: "Board Member", dept: "Administration" },
  { name: "Mr. Chris", title: "Board Member", dept: "Administration" },
  { name: "Mr. Romero", title: "Board Member", dept: "Administration" },
  { name: "Mr. Montgomery", title: "Receptionist", dept: "Administration" },
  { name: "Mr. Anthony", title: "English Teacher", dept: "Teachers" },
  { name: "Mr. Curry", title: "Social Studies Teacher", dept: "Teachers" },
  { name: "Mr. Adam", title: "Science Teacher", dept: "Teachers" },
  { name: "Ms. Angel", title: "Art Teacher", dept: "Teachers" },
  { name: "Mr. Johnes", title: "Coach", dept: "Physical Education" },
  { name: "Mr. Swain", title: "Coach", dept: "Physical Education" },
  { name: "Mr. Woody", title: "School Counselor", dept: "Support Staff" },
  { name: "Mr. Darren", title: "Security", dept: "Support Staff" },
  { name: "Mr. Robert", title: "SRO (Security)", dept: "Support Staff" },
  { name: "Mr. Buckley", title: "SRO (Security)", dept: "Support Staff" },
];

// Restricted roles for inbox access
const inboxRoles = ["Superintendent", "Principal", "Vice Principal"];

function getInitials(name: string) {
  return name.replace(/Dr\.|Mr\.|Ms\./, "").trim().split(" ").filter(Boolean).slice(0, 2).map(n => n[0]).join("").toUpperCase();
}

export default function StaffPortal() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [section, setSection] = useState<Section>("dashboard");
  const [showAddPost, setShowAddPost] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [staffList, setStaffList] = useState(mockStaff);

  const [newPost, setNewPost] = useState({ title: "", category: "General", author: "" });
  const [newEvent, setNewEvent] = useState({ title: "", type: "Academic", date: "", location: "" });
  const [newStaff, setNewStaff] = useState({ name: "", title: "", dept: "Administration" });
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");

  // Grades section state
  const [students, setStudents] = useState<StudentAccount[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentAccount | null>(null);
  const [editGrades, setEditGrades] = useState<StudentGrades | null>(null);
  const [gradesSaved, setGradesSaved] = useState(false);

  // Load data from stores on mount
  useEffect(() => {
    setNews(getAllNews());
    setEvents(getAllEvents());
    setMessages(getAllMessages());
  }, []);

  const handleLogout = () => { logout(); setLocation("/"); };

  // Load students when switching to grades section + poll every 3s for new registrations
  useEffect(() => {
    if (section === "grades") {
      setStudents(getStudents());
      const interval = setInterval(() => {
        setStudents(prev => {
          const fresh = getStudents();
          // Only update if count changed or new emails found
          if (fresh.length !== prev.length) return fresh;
          const prevEmails = new Set(prev.map(s => s.email));
          if (fresh.some(s => !prevEmails.has(s.email))) return fresh;
          return prev;
        });
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [section]);

  function selectStudent(student: StudentAccount) {
    setSelectedStudent(student);
    setEditGrades(getStudentGrades(student.email));
    setGradesSaved(false);
  }

  function updateSubjectGrade(idx: number, field: keyof SubjectGrade, value: string) {
    if (!editGrades) return;
    const updated = editGrades.subjects.map((s, i) =>
      i === idx ? { ...s, [field]: value } : s
    );
    setEditGrades({ ...editGrades, subjects: updated });
    setGradesSaved(false);
  }

  function updateAttendance(field: keyof typeof editGrades.attendance, value: string) {
    if (!editGrades) return;
    setEditGrades({
      ...editGrades,
      attendance: { ...editGrades.attendance, [field]: parseInt(value) || 0 },
    });
    setGradesSaved(false);
  }

  function handleSaveGrades() {
    if (!editGrades) return;
    saveStudentGrades(editGrades);
    setGradesSaved(true);
  }

  const today = new Date(2026, 5, 27);
  const dateStr = today.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', sans-serif", background: "#F1F5F9" }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        background: "#0A192F",
        display: "flex",
        flexDirection: "column",
        padding: "0",
        flexShrink: 0,
        position: "fixed",
        top: 0, left: 0, bottom: 0,
        zIndex: 10,
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/steele-logo.webp" alt="Logo" style={{ width: 36, height: 36, objectFit: "contain" }} />
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 12, letterSpacing: "0.08em" }}>STEELE HEIGHTS</div>
              <div style={{ color: "#B38B4D", fontSize: 9, fontWeight: 600, letterSpacing: "0.12em" }}>ADMIN PORTAL</div>
            </div>
          </div>
        </div>

        {/* User info */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ color: "#64748B", fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 4 }}>SIGNED IN AS</div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{user?.name || "Staff Member"}</div>
          <div style={{ color: "#B38B4D", fontSize: 12, fontWeight: 600 }}>{user?.title || "Staff"}</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 0" }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "11px 20px",
                  background: active ? "rgba(179,139,77,0.12)" : "transparent",
                  color: active ? "#B38B4D" : "#94A3B8",
                  border: active ? "none" : "none",
                  borderLeft: active ? "3px solid #B38B4D" : "3px solid transparent",
                  fontSize: 13,
                  fontWeight: active ? 700 : 500,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.15s",
                }}
              >
                <Icon size={16} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {active && <ChevronRight size={14} />}
              </button>
            );
          })}
        </nav>

        {/* Bottom links */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "12px 0" }}>
          <button
            onClick={() => setLocation("/")}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", background: "transparent", color: "#64748B", border: "none", fontSize: 13, cursor: "pointer" }}
          >
            <Globe size={16} />
            View Public Site
          </button>
          <button
            onClick={handleLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", background: "transparent", color: "#64748B", border: "none", fontSize: 13, cursor: "pointer" }}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 220, flex: 1, padding: 32 }}>

        {/* DASHBOARD */}
        {section === "dashboard" && (
          <div>
            <div style={{ color: "#64748B", fontSize: 13, marginBottom: 8 }}>{dateStr}</div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: "#0A192F", marginBottom: 4, letterSpacing: "-0.02em" }}>
              Welcome back, {user?.name?.split(" ")[0] || "Chris"}.
            </h1>
            <p style={{ color: "#64748B", fontSize: 15, marginBottom: 36 }}>Here's an overview of Steele Heights today.</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
              {[
                { label: "News Posts", value: news.length, icon: "📰", action: "+ Create Post", iconColor: "#3B82F6", onClick: () => setShowAddPost(true), onActionClick: () => { setSection("news"); setShowAddPost(true); } },
                { label: "Events", value: events.length, icon: "📅", action: "+ Add Event", iconColor: "#7C3AED", onActionClick: () => { setSection("events"); setShowAddEvent(true); } },
                { label: "Staff Members", value: staffList.length, icon: "👥", action: "+ Add Staff", iconColor: "#059669", onActionClick: () => { setSection("staff-dir"); setShowAddStaff(true); } },
                { label: "Unread Messages", value: mockMessages.length, icon: "💬", action: "+ View Inbox", iconColor: "#D97706", onActionClick: () => setSection("contact-inbox") },
              ].map((card, i) => (
                <div key={i} style={{
                  background: "#fff",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  padding: "28px 32px",
                  transition: "box-shadow 0.2s",
                }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(10,25,47,0.08)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.boxShadow = "none"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{ fontSize: 28 }}>{card.icon}</div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: "#0A192F" }}>{card.value}</div>
                  </div>
                  <div style={{ color: "#64748B", fontSize: 14, marginBottom: 16 }}>{card.label}</div>
                  <button
                    onClick={card.onActionClick}
                    style={{ color: card.iconColor, fontSize: 13, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    {card.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEWS */}
        {section === "news" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F" }}>News & Posts</h1>
              <button
                onClick={() => setShowAddPost(true)}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >
                <Plus size={16} /> Create Post
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {news.map((post) => (
                <div key={post.id} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{post.title}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8" }}>{post.category} · {post.date} · By {post.author}</div>
                  </div>
                  <button
                    onClick={() => {
                      deleteNews(post.id);
                      setNews(news.filter(n => n.id !== post.id));
                    }}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "#DC2626", padding: 8 }}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {news.length === 0 && (
                <div style={{ textAlign: "center", padding: 60, color: "#94A3B8" }}>No posts yet. Create your first post.</div>
              )}
            </div>

            {showAddPost && (
              <Modal title="Create News Post" onClose={() => setShowAddPost(false)}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const post = { ...newPost, date: "Jun 27, 2026" };
                  addNews(post);
                  setNews([...news, { id: Date.now(), ...post }]);
                  setNewPost({ title: "", category: "General", author: "" });
                  setShowAddPost(false);
                }}>
                  <FormField label="Title" required>
                    <input required value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} style={inputStyle} placeholder="Post title" />
                  </FormField>
                  <FormField label="Category">
                    <select value={newPost.category} onChange={e => setNewPost({ ...newPost, category: e.target.value })} style={inputStyle}>
                      {["Academic", "Arts", "Sports", "Community", "General"].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Author">
                    <input value={newPost.author} onChange={e => setNewPost({ ...newPost, author: e.target.value })} style={inputStyle} placeholder="Author name" />
                  </FormField>
                  <button type="submit" style={submitBtnStyle}>Publish Post</button>
                </form>
              </Modal>
            )}
          </div>
        )}

        {/* EVENTS */}
        {section === "events" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F" }}>Events</h1>
              <button
                onClick={() => setShowAddEvent(true)}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >
                <Plus size={16} /> Add Event
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {events.map((ev) => (
                <div key={ev.id} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{ev.title}</div>
                    <div style={{ fontSize: 12, color: "#94A3B8" }}>{ev.type} · {ev.date} · {ev.location}</div>
                  </div>
                  <button onClick={() => {
                    deleteEvent(ev.id);
                    setEvents(events.filter(e => e.id !== ev.id));
                  }} style={{ background: "none", border: "none", cursor: "pointer", color: "#DC2626", padding: 8 }}>
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            {showAddEvent && (
              <Modal title="Add Event" onClose={() => setShowAddEvent(false)}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  addEvent(newEvent);
                  setEvents(getAllEvents());
                  setNewEvent({ title: "", type: "Academic", date: "", location: "" });
                  setShowAddEvent(false);
                }}>
                  <FormField label="Title" required>
                    <input required value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} style={inputStyle} placeholder="Event title" />
                  </FormField>
                  <FormField label="Type">
                    <select value={newEvent.type} onChange={e => setNewEvent({ ...newEvent, type: e.target.value })} style={inputStyle}>
                      {["Academic", "Holiday", "Parent Meeting", "Sports", "Field Trip"].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Date" required>
                    <input required type="date" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} style={inputStyle} />
                  </FormField>
                  <FormField label="Location">
                    <input value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} style={inputStyle} placeholder="Location" />
                  </FormField>
                  <button type="submit" style={submitBtnStyle}>Add Event</button>
                </form>
              </Modal>
            )}
          </div>
        )}

        {/* STAFF DIRECTORY */}
        {section === "staff-dir" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F" }}>Staff Directory</h1>
              <button
                onClick={() => setShowAddStaff(true)}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >
                <Plus size={16} /> Add Staff
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {staffList.map((member, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "24px 20px", textAlign: "center", position: "relative" }}>
                  <button
                    onClick={() => setStaffList(staffList.filter((_, j) => j !== i))}
                    style={{ position: "absolute", top: 10, right: 10, background: "none", border: "none", cursor: "pointer", color: "#DC2626" }}
                  >
                    <X size={14} />
                  </button>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#0A192F", color: "#B38B4D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, margin: "0 auto 12px" }}>
                    {getInitials(member.name)}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{member.name}</div>
                  <div style={{ fontSize: 12, color: "#64748B", marginBottom: 8 }}>{member.title}</div>
                  <span style={{ background: "#F1F5F9", color: "#64748B", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{member.dept}</span>
                </div>
              ))}
            </div>

            {showAddStaff && (
              <Modal title="Add Staff Member" onClose={() => setShowAddStaff(false)}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setStaffList([...staffList, newStaff]);
                  setNewStaff({ name: "", title: "", dept: "Administration" });
                  setShowAddStaff(false);
                }}>
                  <FormField label="Full Name" required>
                    <input required value={newStaff.name} onChange={e => setNewStaff({ ...newStaff, name: e.target.value })} style={inputStyle} placeholder="Dr./Mr./Ms. Last Name" />
                  </FormField>
                  <FormField label="Title / Role" required>
                    <input required value={newStaff.title} onChange={e => setNewStaff({ ...newStaff, title: e.target.value })} style={inputStyle} placeholder="e.g. English Teacher" />
                  </FormField>
                  <FormField label="Department">
                    <select value={newStaff.dept} onChange={e => setNewStaff({ ...newStaff, dept: e.target.value })} style={inputStyle}>
                      {["Administration", "Teachers", "Physical Education", "Support Staff"].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </FormField>
                  <button type="submit" style={submitBtnStyle}>Add Staff</button>
                </form>
              </Modal>
            )}
          </div>
        )}

        {/* CONTACT INBOX */}
        {section === "contact-inbox" && (
          <div>
            {/* Check if current user can access inbox */}
            {!inboxRoles.includes(user?.title || "") ? (
              <div>
                <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F", marginBottom: 28 }}>Contact Inbox</h1>
                <div style={{ textAlign: "center", padding: "80px 24px", background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0A192F", marginBottom: 8 }}>Access Restricted</div>
                  <div style={{ color: "#94A3B8", fontSize: 14 }}>Only Superintendent, Principal, and Vice Principal can view the contact inbox.</div>
                </div>
              </div>
            ) : selectedMessageId ? (
              /* Message detail view */
              <div>
                <button
                  onClick={() => {
                    setSelectedMessageId(null);
                    setReplyText("");
                  }}
                  style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 13, fontWeight: 600, marginBottom: 20, padding: 0 }}>
                  ← Back to Inbox
                </button>
                {messages.find(m => m.id === selectedMessageId) && (
                  <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                    {/* Message header */}
                    <div style={{ padding: "24px 28px", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: "#0A192F", marginBottom: 6 }}>{messages.find(m => m.id === selectedMessageId)?.subject}</div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>
                        From: <span style={{ fontWeight: 700, color: "#0A192F" }}>{messages.find(m => m.id === selectedMessageId)?.from}</span>
                        {" "}({messages.find(m => m.id === selectedMessageId)?.email})
                      </div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{messages.find(m => m.id === selectedMessageId)?.date}</div>
                    </div>
                    {/* Message body */}
                    <div style={{ padding: "24px 28px", borderBottom: "1px solid #E2E8F0", minHeight: 120 }}>
                      <div style={{ fontSize: 14, color: "#0A192F", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                        {messages.find(m => m.id === selectedMessageId)?.message}
                      </div>
                    </div>
                    {/* Replies */}
                    {messages.find(m => m.id === selectedMessageId)?.replies && messages.find(m => m.id === selectedMessageId)!.replies.length > 0 && (
                      <div style={{ padding: "20px 28px", borderBottom: "1px solid #E2E8F0", background: "#F8FAFC" }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Replies</div>
                        {messages.find(m => m.id === selectedMessageId)?.replies.map((reply) => (
                          <div key={reply.id} style={{ padding: "12px 14px", background: "#fff", borderRadius: 8, marginBottom: 8, border: "1px solid #E2E8F0" }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: "#0A192F" }}>{reply.from}</div>
                            <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>{reply.date}</div>
                            <div style={{ fontSize: 13, color: "#64748b" }}>{reply.message}</div>
                            {reply.sentToUser && (
                              <div style={{ fontSize: 10, color: "#22c55e", marginTop: 6, fontWeight: 600 }}>✓ Email sent to sender</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {/* Reply form */}
                    <div style={{ padding: "24px 28px" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#0A192F", marginBottom: 12 }}>Send a Reply</div>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply..."
                        style={{ width: "100%", padding: "12px 14px", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 13, color: "#0A192F", fontFamily: "'Inter', sans-serif", boxSizing: "border-box", minHeight: 100, marginBottom: 12 }}
                      />
                      <button
                        onClick={() => {
                          if (!replyText.trim()) return;
                          const msg = messages.find(m => m.id === selectedMessageId);
                          if (msg && user?.email) {
                            addReply(selectedMessageId, {
                              from: user.name || "Staff",
                              replyEmail: user.email,
                              message: replyText,
                              date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" }),
                              sentToUser: false,
                            });
                            // Simulate sending email to contact
                            markReplySent(selectedMessageId, Date.now());
                            setMessages(getAllMessages());
                            setReplyText("");
                          }
                        }}
                        style={{ padding: "10px 24px", background: "#0A192F", color: "#B38B4D", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                        Send Reply & Email to Sender
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Inbox list view */
              <div>
                <div style={{ marginBottom: 28 }}>
                  <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F", margin: 0, marginBottom: 4 }}>Contact Inbox</h1>
                  <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>Messages from school enrollment and contact forms</p>
                </div>
                {messages.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "80px 24px", background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0" }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#0A192F", marginBottom: 8 }}>Inbox is empty</div>
                    <div style={{ color: "#94A3B8", fontSize: 14 }}>No messages yet. They'll appear here when someone contacts the school.</div>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {messages.map((msg) => (
                      <button
                        key={msg.id}
                        onClick={() => {
                          setSelectedMessageId(msg.id);
                          markAsRead(msg.id);
                          setMessages(getAllMessages());
                        }}
                        style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                          padding: "16px 24px", background: msg.read ? "#fff" : "#FFFBF5",
                          border: "1px solid #E2E8F0", borderRadius: 12, cursor: "pointer",
                          textAlign: "left", transition: "all 0.2s", borderLeft: msg.read ? "none" : `4px solid ${GOLD}`,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{msg.subject}</div>
                          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>From: {msg.from} ({msg.email})</div>
                          <div style={{ fontSize: 12, color: "#94a3b8" }}>{msg.message.substring(0, 80)}...</div>
                        </div>
                        <div style={{ textAlign: "right", marginLeft: 16, minWidth: 100 }}>
                          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>{msg.date}</div>
                          {!msg.read && <div style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: GOLD }} />}
                          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>{msg.replies.length} replies</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* GRADES */}
        {section === "grades" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div>
                <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F", margin: 0 }}>Grades</h1>
                <p style={{ color: "#64748B", fontSize: 13, margin: "4px 0 0" }}>Select a student to enter grades and attendance.</p>
              </div>
              <button
                onClick={() => setStudents(getStudents())}
                style={{ padding: "9px 18px", background: "#F1F5F9", color: "#0A192F", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
              >
                Refresh List
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24, alignItems: "start" }}>
              {/* Student list */}
              <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", background: "#0A192F", color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span>Registered Students ({students.length})</span>
                  <span style={{ fontSize: 9, color: "rgba(179,139,77,0.6)", fontWeight: 500 }}>auto-updates</span>
                </div>
                {students.length === 0 ? (
                  <div style={{ padding: 32, textAlign: "center", color: "#94A3B8", fontSize: 13 }}>
                    No students registered yet.<br />Students appear here after they sign up.
                  </div>
                ) : (
                  <div style={{ maxHeight: 520, overflowY: "auto" }}>
                    {students.map((s) => {
                      const active = selectedStudent?.email === s.email;
                      return (
                        <button
                          key={s.email}
                          onClick={() => selectStudent(s)}
                          style={{
                            width: "100%", display: "block", textAlign: "left",
                            padding: "14px 20px",
                            background: active ? "rgba(179,139,77,0.08)" : "transparent",
                            borderLeft: active ? "3px solid #B38B4D" : "3px solid transparent",
                            borderTop: "none", borderRight: "none", borderBottom: "1px solid #F1F5F9",
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: 13, color: "#0A192F" }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{s.grade} · {s.email}</div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Grade editor */}
              {!selectedStudent ? (
                <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: 48, textAlign: "center", color: "#94A3B8" }}>
                  <GraduationCap size={40} style={{ opacity: 0.3, marginBottom: 12 }} />
                  <div style={{ fontSize: 15, fontWeight: 600 }}>Select a student to begin grading</div>
                </div>
              ) : editGrades ? (
                <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", overflow: "hidden" }}>
                  {/* Header */}
                  <div style={{ padding: "20px 28px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: "#0A192F" }}>{selectedStudent.name}</div>
                      <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>{selectedStudent.grade} · {selectedStudent.email}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, padding: "10px 20px", textAlign: "center" }}>
                        <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>GPA</div>
                        <div style={{ fontSize: 22, fontWeight: 900, color: "#0A192F" }}>{calcGPA(editGrades.subjects)}</div>
                      </div>
                      <button
                        onClick={handleSaveGrades}
                        style={{
                          padding: "10px 24px", background: gradesSaved ? "#22c55e" : "#0A192F",
                          color: gradesSaved ? "#fff" : "#B38B4D", border: "none", borderRadius: 8,
                          fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
                        }}
                      >
                        {gradesSaved ? "✓ Saved" : "Save Grades"}
                      </button>
                    </div>
                  </div>

                  {/* Subjects table */}
                  <div style={{ padding: "0 28px 28px" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", padding: "20px 0 12px" }}>Subject Grades</div>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ borderBottom: "2px solid #E2E8F0" }}>
                          {["Subject", "Letter Grade", "Percent", "Comment"].map(h => (
                            <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {editGrades.subjects.map((s, i) => (
                          <tr key={s.subject} style={{ borderBottom: "1px solid #F1F5F9" }}>
                            <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: "#0A192F", width: 200 }}>{s.subject}</td>
                            <td style={{ padding: "12px" }}>
                              <select
                                value={s.grade}
                                onChange={e => updateSubjectGrade(i, "grade", e.target.value as LetterGrade)}
                                style={{
                                  padding: "7px 10px", border: "1px solid #E2E8F0", borderRadius: 6,
                                  fontSize: 13, fontWeight: 700, color: "#0A192F", background: "#fff",
                                  cursor: "pointer",
                                }}
                              >
                                {(["—", "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"] as LetterGrade[]).map(g => (
                                  <option key={g} value={g}>{g}</option>
                                ))}
                              </select>
                            </td>
                            <td style={{ padding: "12px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <input
                                  type="number"
                                  min={0} max={100}
                                  value={s.percent}
                                  onChange={e => updateSubjectGrade(i, "percent", e.target.value)}
                                  placeholder="—"
                                  style={{ width: 64, padding: "7px 10px", border: "1px solid #E2E8F0", borderRadius: 6, fontSize: 13, color: "#0A192F" }}
                                />
                                <span style={{ fontSize: 12, color: "#94A3B8" }}>%</span>
                              </div>
                            </td>
                            <td style={{ padding: "12px" }}>
                              <input
                                type="text"
                                value={s.comment}
                                onChange={e => updateSubjectGrade(i, "comment", e.target.value)}
                                placeholder="Optional note..."
                                style={{ width: "100%", padding: "7px 10px", border: "1px solid #E2E8F0", borderRadius: 6, fontSize: 13, color: "#0A192F", boxSizing: "border-box" as const }}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Attendance */}
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", padding: "24px 0 12px" }}>Attendance</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                      {([
                        { field: "present" as const, label: "Days Present", color: "#22c55e" },
                        { field: "absent" as const, label: "Days Absent", color: "#ef4444" },
                        { field: "late" as const, label: "Days Late", color: "#f59e0b" },
                      ]).map(({ field, label, color }) => (
                        <div key={field} style={{ background: "#F8FAFC", borderRadius: 8, padding: "16px", border: "1px solid #E2E8F0" }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{label}</div>
                          <input
                            type="number"
                            min={0}
                            value={editGrades.attendance[field]}
                            onChange={e => updateAttendance(field, e.target.value)}
                            style={{
                              width: "100%", padding: "10px 12px", border: `2px solid ${color}40`,
                              borderRadius: 6, fontSize: 20, fontWeight: 800, color,
                              background: "#fff", boxSizing: "border-box" as const, textAlign: "center" as const,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {section === "settings" && (
          <div style={{ maxWidth: 560 }}>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0A192F", marginBottom: 8 }}>Settings</h1>
            <p style={{ color: "#64748B", fontSize: 14, marginBottom: 32 }}>Manage your account preferences.</p>

            {/* Account info card */}
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "24px 28px", marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Account</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>Name</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0A192F" }}>{user?.name}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>Email</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0A192F" }}>{user?.email}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748B" }}>Role</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0A192F" }}>{user?.title}</span>
                </div>
              </div>
            </div>

            {/* Password card */}
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8F0", padding: "24px 28px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Security</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>Password</div>
                  <div style={{ fontSize: 13, color: "#64748B" }}>Update your login password</div>
                </div>
                <button
                  onClick={() => setShowChangePwd(true)}
                  style={{
                    padding: "9px 20px", background: "#0A192F", color: "#B38B4D",
                    border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700,
                    cursor: "pointer", fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {showChangePwd && user?.email && (
        <ChangePasswordModal
          email={user.email}
          role="staff"
          onClose={() => setShowChangePwd(false)}
        />
      )}
    </div>
  );
}

// Shared sub-components
function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 24,
    }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 36, width: "100%", maxWidth: 420, position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: "#64748B" }}>
          <X size={20} />
        </button>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: "#0A192F", marginBottom: 24 }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 11, fontWeight: 700, color: "#0A192F", letterSpacing: "0.08em", display: "block", marginBottom: 6, textTransform: "uppercase" }}>
        {label}{required && " *"}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "11px 14px", border: "1px solid #E2E8F0", borderRadius: 8,
  fontSize: 14, color: "#0A192F", outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif", background: "#fff",
};

const submitBtnStyle: React.CSSProperties = {
  width: "100%", padding: "13px", background: "#0A192F", color: "#B38B4D",
  border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer",
  marginTop: 8, fontFamily: "'Inter', sans-serif",
};
