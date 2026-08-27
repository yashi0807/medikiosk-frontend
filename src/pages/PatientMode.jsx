import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

function PatientMode() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const consent = sessionStorage.getItem("medikiosk_consent");
    const raw = sessionStorage.getItem("medikiosk_patient");

    if (consent !== "true") {
      setError("Consent not found. Please complete consent first.");
      return;
    }

    if (!raw) {
      setError("Patient details not found. Please register again.");
      return;
    }

    try {
      setPatient(JSON.parse(raw));
    } catch {
      setError("Saved patient data is invalid. Please register again.");
    }
  }, []);

  if (error) {
    return (
      <div style={styles.page}>
        <header style={styles.navbar}>
          <div style={styles.logo} onClick={() => navigate("/")}>
            MediKiosk
          </div>
        </header>
        <main style={styles.main}>
          <div style={styles.card}>
            <h1 style={styles.title}>Session incomplete</h1>
            <p style={styles.desc}>{error}</p>
            <button
              type="button"
              style={styles.continueBtn}
              onClick={() => navigate("/registration")}
            >
              Go to Registration
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!patient) {
    return (
      <div style={styles.page}>
        <div style={styles.loading}>Loading session...</div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("pm_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("pm_eyebrow")}</p>
          <h1 style={styles.title}>
            {tr("pm_welcome")}, {patient.name}
          </h1>
          <p style={styles.desc}>{tr("pm_desc")}</p>

          <div style={styles.infoBox}>
            <div style={styles.infoRow}>
              <span>{tr("age")}</span>
              <strong>
                {patient.age} {tr("years")}
              </strong>
            </div>
            <div style={styles.infoRow}>
              <span>{tr("gender")}</span>
              <strong>{patient.gender}</strong>
            </div>
            <div style={styles.infoRow}>
              <span>{tr("phone")}</span>
              <strong>{patient.phone}</strong>
            </div>
            <div style={styles.infoRow}>
              <span>Language</span>
              <strong>{(patient.language || lang || "en").toUpperCase()}</strong>
            </div>
          </div>

          <div style={styles.notice}>{tr("pm_notice")}</div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/consent")}
            >
              {tr("back")}
            </button>

            <button
              type="button"
              style={styles.continueBtn}
              onClick={() => navigate("/history")}
            >
              {tr("pm_continue")}
            </button>
          </div>
        </div>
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
  loading: {
    padding: "80px 20px",
    textAlign: "center",
    color: "#64748b",
    fontWeight: 600,
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "#ffffff",
    borderBottom: "1px solid #e5eaf0",
  },
  logo: {
    fontSize: "1.4rem",
    fontWeight: 700,
    color: "#2563eb",
    cursor: "pointer",
  },
  step: {
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#64748b",
  },
  main: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "48px 20px 60px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px 36px",
    boxShadow: "0 10px 40px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e8eef7",
  },
  eyebrow: {
    margin: "0 0 8px",
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: "#2563eb",
  },
  title: {
    margin: "0 0 10px",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: "0 0 22px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  infoBox: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "14px 16px",
    marginBottom: "18px",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "8px 0",
    borderBottom: "1px solid #eef2f7",
    color: "#334155",
    fontSize: "0.95rem",
  },
  notice: {
    marginBottom: "24px",
    fontSize: "0.9rem",
    color: "#1d4ed8",
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "10px",
    padding: "12px 14px",
    fontWeight: 600,
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
  },
  backBtn: {
    padding: "12px 22px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    background: "#ffffff",
    color: "#334155",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  continueBtn: {
    padding: "12px 28px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.25)",
  },
};

export default PatientMode;