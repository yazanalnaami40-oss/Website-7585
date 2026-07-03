import { useState } from "react";
import Header from "../components/layout/header";
import Footer from "../components/layout/footer";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const events = [
  { year: 2026, month: 5, day: 24, title: "Waterpark Trip", type: "Field Trip", location: "Local Waterpark", time: "8:00 AM – 4:00 PM" },
  { year: 2026, month: 5, day: 27, title: "End-of-Year Field Day", type: "Sports", location: "School Grounds", time: "9:00 AM – 2:00 PM" },
  { year: 2026, month: 5, day: 30, title: "5th Grade Graduation Ceremony", type: "Academic", location: "Main Gymnasium", time: "10:00 AM – 11:30 AM" },
  { year: 2026, month: 6, day: 1, title: "Last Day of School", type: "Holiday", location: "All Classrooms", time: "All Day" },
  { year: 2026, month: 7, day: 20, title: "Back-to-School Parent Information Night", type: "Parent Meeting", location: "Main Gymnasium", time: "6:00 PM – 8:00 PM" },
  { year: 2026, month: 7, day: 31, title: "First Day of School 2026–2027", type: "Academic", location: "All Classrooms", time: "All Day" },
];

const typeColors: Record<string, string> = {
  Academic: "#0A192F",
  "Field Trip": "#166534",
  Sports: "#7C3AED",
  Holiday: "#B38B4D",
  "Parent Meeting": "#DC2626",
};

function getCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return { firstDay, daysInMonth };
}

export default function EventsPage() {
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);

  const { firstDay, daysInMonth } = getCalendarDays(currentYear, currentMonth);
  const monthEvents = events.filter((e) => e.month === currentMonth && e.year === currentYear);

  const getEventsForDay = (day: number) =>
    events.filter((e) => e.day === day && e.month === currentMonth && e.year === currentYear);

  const upcomingEvents = [...events].sort((a, b) => {
    const da = new Date(a.year, a.month, a.day).getTime();
    const db = new Date(b.year, b.month, b.day).getTime();
    return da - db;
  }).filter((e) => {
    const d = new Date(e.year, e.month, e.day);
    return d >= new Date(2026, 5, 27); // today
  });

  function prevMonth() {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1); }
    else setCurrentMonth((m) => m - 1);
  }
  function nextMonth() {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1); }
    else setCurrentMonth((m) => m + 1);
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Inter', sans-serif" }}>
      <Header />

      {/* Page Hero */}
      <section style={{
        background: "linear-gradient(135deg, #0A192F 0%, #0D2240 100%)",
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ color: "#B38B4D", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
            SCHOOL CALENDAR
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 16 }}>
            Events Calendar
          </h1>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#F1F5F9", flex: 1 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 380px", gap: 32 }} className="events-grid">
          {/* Calendar */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden" }}>
            {/* Month header */}
            <div style={{ background: "#0A192F", padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button onClick={prevMonth} style={{ color: "#B38B4D", background: "none", border: "none", cursor: "pointer", fontSize: 20, fontWeight: 700 }}>‹</button>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, letterSpacing: "0.05em" }}>
                {MONTHS[currentMonth]} {currentYear}
              </div>
              <button onClick={nextMonth} style={{ color: "#B38B4D", background: "none", border: "none", cursor: "pointer", fontSize: 20, fontWeight: 700 }}>›</button>
            </div>

            {/* Day headers */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", borderBottom: "1px solid #E2E8F0" }}>
              {DAYS.map((d) => (
                <div key={d} style={{ padding: "12px 0", textAlign: "center", fontSize: 11, fontWeight: 700, color: "#64748B", letterSpacing: "0.08em" }}>{d}</div>
              ))}
            </div>

            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
              {/* Empty cells before first day */}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} style={{ borderRight: "1px solid #F1F5F9", borderBottom: "1px solid #F1F5F9", minHeight: 80 }} />
              ))}
              {/* Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dayEvents = getEventsForDay(day);
                const isToday = day === 27 && currentMonth === 5 && currentYear === 2026;
                return (
                  <div key={day} style={{
                    borderRight: "1px solid #F1F5F9",
                    borderBottom: "1px solid #F1F5F9",
                    minHeight: 80,
                    padding: 8,
                    background: isToday ? "#EFF6FF" : "#fff",
                  }}>
                    <div style={{
                      width: 26, height: 26,
                      borderRadius: "50%",
                      background: isToday ? "#0A192F" : "none",
                      color: isToday ? "#B38B4D" : "#0A192F",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: isToday ? 800 : 500,
                      marginBottom: 4,
                    }}>
                      {day}
                    </div>
                    {dayEvents.map((ev, j) => (
                      <div key={j} style={{
                        background: typeColors[ev.type] || "#0A192F",
                        color: "#fff",
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "2px 6px",
                        borderRadius: 4,
                        marginBottom: 2,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}>
                        {ev.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: "#0A192F", marginBottom: 20 }}>Upcoming Events</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {upcomingEvents.map((ev, i) => {
                const monthName = MONTHS[ev.month].substring(0, 3).toUpperCase();
                return (
                  <div key={i} style={{
                    background: "#fff",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    padding: "16px 20px",
                    display: "flex",
                    gap: 16,
                    alignItems: "flex-start",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = "#B38B4D";
                      el.style.boxShadow = "0 4px 16px rgba(10,25,47,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = "#E2E8F0";
                      el.style.boxShadow = "none";
                    }}
                  >
                    <div style={{ textAlign: "center", minWidth: 48, background: "#0A192F", borderRadius: 8, padding: "8px 6px" }}>
                      <div style={{ color: "#B38B4D", fontSize: 9, fontWeight: 700, letterSpacing: "0.1em" }}>{monthName}</div>
                      <div style={{ color: "#fff", fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{ev.day}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0A192F", marginBottom: 4 }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: "#64748B" }}>{ev.location}</div>
                      <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{ev.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .events-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
