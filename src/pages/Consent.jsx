import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

function Consent() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const [checks, setChecks] = useState({
    data: false,
    ai: false,
    doctor: false,
  });

  const allChecked = checks.data && checks.ai && checks.doctor;

  const toggle = (key) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleContinue = () => {
    if (!allChecked) return;

    sessionStorage.setItem("medikiosk_consent", "true");

    const patient = sessionStorage.getItem("medikiosk_patient");
    if (!patient) {
      alert("Patient details missing. Please register again.");
      navigate("/registration");
      return;
    }

    navigate("/patient-mode");
  };

  const items = [
    {
      key: "data",
      title: tr("cons_data_title"),
      text: tr("cons_data_text"),
    },
    {
      key: "ai",
      title: tr("cons_ai_title"),
      text: tr("cons_ai_text"),
    },
    {
      key: "doctor",
      title: tr("cons_doc_title"),
      text: tr("cons_doc_text"),
    },
  ];

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("cons_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("cons_eyebrow")}</p>
          <h1 style={styles.title}>{tr("cons_title")}</h1>
          <p style={styles.desc}>{tr("cons_desc")}</p>

          <div style={styles.list}>
            {items.map((item) => {
              const active = checks[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggle(item.key)}
                  style={{
                    ...styles.checkCard,
                    ...(active ? styles.checkCardActive : {}),
                  }}
                >
                  <div
                    style={{
                      ...styles.checkbox,
                      ...(active ? styles.checkboxActive : {}),
                    }}
                  >
                    {active ? "✓" : ""}
                  </div>
                  <div>
                    <div style={styles.checkTitle}>{item.title}</div>
                    <div style={styles.checkDesc}>{item.text}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={styles.notice}>{tr("cons_notice")}</div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/registration")}
            >
              {tr("back")}
            </button>

            <button
              type="button"
              style={{
                ...styles.continueBtn,
                opacity: allChecked ? 1 : 0.5,
                cursor: allChecked ? "pointer" : "not-allowed",
              }}
              disabled={!allChecked}
              onClick={handleContinue}
            >
              {tr("cons_agree")}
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
    margin: "0 0 24px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "18px",
  },
  checkCard: {
    display: "flex",
    gap: "14px",
    alignItems: "flex-start",
    width: "100%",
    textAlign: "left",
    padding: "16px",
    borderRadius: "14px",
    border: "2px solid #e2e8f0",
    background: "#f8fafc",
    cursor: "pointer",
  },
  checkCardActive: {
    border: "2px solid #2563eb",
    background: "#eff6ff",
  },
  checkbox: {
    width: "28px",
    height: "28px",
    minWidth: "28px",
    borderRadius: "8px",
    border: "2px solid #2563eb",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    color: "#2563eb",
    marginTop: "2px",
  },
  checkboxActive: {
    background: "#2563eb",
    color: "#ffffff",
  },
  checkTitle: {
    fontSize: "1rem",
    fontWeight: 750,
    color: "#0f172a",
    marginBottom: "4px",
  },
  checkDesc: {
    fontSize: "0.92rem",
    color: "#64748b",
    lineHeight: 1.45,
    fontWeight: 500,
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
    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.25)",
  },
};

export default Consent;