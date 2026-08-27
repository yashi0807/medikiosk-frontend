import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

const DEMO_CASES = [
  {
    id: "P-1001",
    name: "Ramesh Kumar",
    age: 52,
    gender: "Male",
    phone: "9876543210",
    answers: {
      chief_complaint: "Chest Pain",
      duration: "1–3 days",
      severity: "7",
      past_history: "Diabetes",
      allergies: "No known allergies",
    },
    ocr: {
      entities: [
        { label: "HbA1c", value: "8.2%", status: "high" },
        { label: "BP", value: "148/92", status: "high" },
      ],
    },
    redFlags: ["Chest pain symptom", "Abnormal lab values in uploaded report"],
    status: "pending_review",
  },
  {
    id: "P-1002",
    name: "Sunita Devi",
    age: 34,
    gender: "Female",
    phone: "9123456780",
    answers: {
      chief_complaint: "Fever",
      duration: "4–7 days",
      severity: "5",
      past_history: "None",
      allergies: "No known allergies",
    },
    ocr: null,
    redFlags: [],
    status: "pending_review",
  },
];

function DoctorDashboard() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const [cases, setCases] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(sessionStorage.getItem("medikiosk_cases") || "[]");
    setCases([...saved, ...DEMO_CASES]);
  }, []);

  const pending = cases.filter((c) => c.status !== "confirmed");
  const redCount = cases.filter((c) => (c.redFlags || []).length > 0).length;

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("doc_dash_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.top}>
          <div>
            <h1 style={styles.title}>{tr("doc_dash_title")}</h1>
            <p style={styles.desc}>{tr("doc_dash_desc")}</p>
          </div>
          <div style={styles.stats}>
            <div style={styles.stat}>
              <div style={styles.statN}>{pending.length}</div>
              <div style={styles.statL}>{tr("pending")}</div>
            </div>
            <div style={{ ...styles.stat, background: "#fef2f2" }}>
              <div style={{ ...styles.statN, color: "#dc2626" }}>{redCount}</div>
              <div style={styles.statL}>{tr("red_flags")}</div>
            </div>
          </div>
        </div>

        <div style={styles.list}>
          {cases.map((c) => (
            <button
              key={c.id}
              type="button"
              style={styles.caseCard}
              onClick={() => navigate(`/doctor/review/${c.id}`)}
            >
              <div style={styles.caseTop}>
                <div>
                  <div style={styles.name}>{c.name}</div>
                  <div style={styles.meta}>
                    {c.id} · {c.age}Y · {c.gender}
                  </div>
                </div>
                <div style={styles.badges}>
                  {(c.redFlags || []).length > 0 && (
                    <span style={styles.badgeRed}>🚩 {tr("red_flags")}</span>
                  )}
                  <span
                    style={
                      c.status === "confirmed"
                        ? styles.badgeGreen
                        : styles.badgeAmber
                    }
                  >
                    {c.status === "confirmed" ? tr("confirmed") : tr("pending")}
                  </span>
                </div>
              </div>

              <div style={styles.complaint}>
                <strong>CC:</strong> {c.answers?.chief_complaint || "—"}
                {c.answers?.duration ? ` · ${c.answers.duration}` : ""}
                {c.answers?.severity ? ` · ${c.answers.severity}/10` : ""}
              </div>

              <div style={styles.open}>{tr("tap_review")}</div>
            </button>
          ))}
        </div>

        <button
          type="button"
          style={styles.homeBtn}
          onClick={() => navigate("/")}
        >
          {tr("back_home")}
        </button>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f8fc",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "#1e3a5f",
    color: "#ffffff",
  },
  logo: {
    fontSize: "1.4rem",
    fontWeight: 700,
    color: "#ffffff",
    cursor: "pointer",
  },
  step: {
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#bfdbfe",
  },
  main: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "32px 20px 60px",
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "22px",
  },
  title: {
    margin: "0 0 6px",
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: 0,
    color: "#64748b",
    fontSize: "0.98rem",
  },
  stats: { display: "flex", gap: "10px" },
  stat: {
    background: "#dbeafe",
    borderRadius: "14px",
    padding: "12px 18px",
    textAlign: "center",
    minWidth: "84px",
  },
  statN: {
    fontSize: "1.6rem",
    fontWeight: 800,
    color: "#1d4ed8",
  },
  statL: {
    fontSize: "0.75rem",
    fontWeight: 700,
    color: "#64748b",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "20px",
  },
  caseCard: {
    textAlign: "left",
    width: "100%",
    border: "1px solid #e2e8f0",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "18px",
    cursor: "pointer",
    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.04)",
  },
  caseTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },
  name: {
    fontSize: "1.15rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  meta: {
    fontSize: "0.85rem",
    color: "#64748b",
    fontWeight: 600,
  },
  badges: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  },
  badgeRed: {
    background: "#fef2f2",
    color: "#dc2626",
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "0.75rem",
    fontWeight: 800,
  },
  badgeAmber: {
    background: "#fffbeb",
    color: "#b45309",
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "0.75rem",
    fontWeight: 800,
  },
  badgeGreen: {
    background: "#ecfdf5",
    color: "#047857",
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "0.75rem",
    fontWeight: 800,
  },
  complaint: {
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "10px 12px",
    color: "#334155",
    fontSize: "0.92rem",
    marginBottom: "8px",
  },
  open: {
    color: "#2563eb",
    fontWeight: 800,
    fontSize: "0.9rem",
  },
  homeBtn: {
    padding: "12px 22px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    background: "#ffffff",
    color: "#334155",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default DoctorDashboard;