import { useState } from "react";
import { X, KeyRound, Eye, EyeOff } from "lucide-react";
import { getPassword, setPassword } from "../lib/passwords";

const NAVY = "#0A192F";
const GOLD = "#B38B4D";

interface Props {
  email: string;
  role: "staff" | "student" | "parent";
  onClose: () => void;
}

export default function ChangePasswordModal({ email, role, onClose }: Props) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const stored = getPassword(email, role);
    if (current !== stored) {
      setError("Current password is incorrect.");
      return;
    }
    if (next.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (next !== confirm) {
      setError("New passwords don't match.");
      return;
    }
    if (next === current) {
      setError("New password must be different from your current password.");
      return;
    }

    setPassword(email, next);
    setSuccess(true);
  }

  const inputBase: React.CSSProperties = {
    flex: 1,
    padding: "10px 14px",
    border: "1.5px solid #E2E8F0",
    borderRadius: 8,
    fontSize: 14,
    color: NAVY,
    outline: "none",
    fontFamily: "'Inter', sans-serif",
    background: "#fff",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 200, padding: 24,
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: "#fff", borderRadius: 16, padding: 36,
        width: "100%", maxWidth: 420, boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
        position: "relative",
      }}>
        {/* Close */}
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: "#64748B" }}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: `linear-gradient(135deg, ${NAVY}, #1e3a5f)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <KeyRound size={20} color={GOLD} />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: NAVY }}>Change Password</div>
            <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>{email}</div>
          </div>
        </div>

        {success ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: NAVY, marginBottom: 8 }}>Password updated!</div>
            <div style={{ fontSize: 13, color: "#64748B", marginBottom: 28 }}>
              Your new password is active. Use it next time you sign in.
            </div>
            <button
              onClick={onClose}
              style={{
                padding: "11px 32px", background: NAVY, color: GOLD,
                border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700,
                cursor: "pointer", fontFamily: "'Inter', sans-serif",
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Current password */}
            <div>
              <label style={labelStyle}>Current Password</label>
              <div style={{ display: "flex", gap: 0, position: "relative" }}>
                <input
                  type={showCurrent ? "text" : "password"}
                  required
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="Enter current password"
                  style={{ ...inputBase, paddingRight: 44, width: "100%" }}
                  onFocus={(e) => { e.target.style.borderColor = GOLD; }}
                  onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                />
                <button type="button" onClick={() => setShowCurrent(v => !v)} style={eyeBtn}>
                  {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* New password */}
            <div>
              <label style={labelStyle}>New Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showNext ? "text" : "password"}
                  required
                  value={next}
                  onChange={(e) => setNext(e.target.value)}
                  placeholder="At least 6 characters"
                  style={{ ...inputBase, paddingRight: 44, width: "100%" }}
                  onFocus={(e) => { e.target.style.borderColor = GOLD; }}
                  onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                />
                <button type="button" onClick={() => setShowNext(v => !v)} style={eyeBtn}>
                  {showNext ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm */}
            <div>
              <label style={labelStyle}>Confirm New Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showConfirm ? "text" : "password"}
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repeat new password"
                  style={{ ...inputBase, paddingRight: 44, width: "100%" }}
                  onFocus={(e) => { e.target.style.borderColor = GOLD; }}
                  onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                />
                <button type="button" onClick={() => setShowConfirm(v => !v)} style={eyeBtn}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px", color: "#DC2626", fontSize: 13 }}>
                {error}
              </div>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1, padding: 11, fontSize: 13, fontWeight: 600,
                  background: "#F8FAFC", color: "#64748B", border: "1px solid #E2E8F0",
                  borderRadius: 8, cursor: "pointer", fontFamily: "'Inter', sans-serif",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  flex: 2, padding: 11, fontSize: 13, fontWeight: 700,
                  background: NAVY, color: GOLD, border: "none",
                  borderRadius: 8, cursor: "pointer", fontFamily: "'Inter', sans-serif",
                }}
              >
                Update Password
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 11, fontWeight: 700,
  color: NAVY, letterSpacing: "0.08em",
  marginBottom: 6, textTransform: "uppercase",
};

const eyeBtn: React.CSSProperties = {
  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
  background: "none", border: "none", cursor: "pointer", color: "#94A3B8",
  display: "flex", alignItems: "center", padding: 0,
};
