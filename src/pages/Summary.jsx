import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

function Summary() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const patient = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("medikiosk_patient") || "{}");
    } catch {
      return {};
    }
  }, []);

  const answers = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("medikiosk_answers") || "{}");
    } catch {
      return {};
    }
  }, []);

  const ocr = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("medikiosk_ocr") || "null");
    } catch {
      return null;
    }
  }, []);

  const complaint = answers.chief_complaint || "—";
  const severity = answers.severity || "—";
  const duration = answers.duration || "—";
  const past = answers.past_history || "—";
  const allergies = answers.allergies || "—";

  const redFlags = [];
  const c = String(complaint).toLowerCase();
  if (c.includes("chest") || c.includes("छाती")) redFlags.push(tr("sum_red_chest"));
  if (String(severity) === "9" || String(severity) === "10" || String(severity) === "7" || String(severity) === "8") {
    redFlags.push(tr("sum_red_severity"));
  }
  if (ocr?.entities?.some((e) => e.status === "high")) {
    redFlags.push(tr("sum_red_labs"));
  }

  const finish = () => {
    const caseData = {
      id: "P-" + Date.now().toString().slice(-6),
      name: patient.name || "Unknown",
      age: patient.age || "—",
      gender: patient.gender || "—",
      phone: patient.phone || "—",
      language: patient.language || lang || "en",
      answers,
      ocr,
      redFlags,
      status: "pending_review",
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(sessionStorage.getItem("medikiosk_cases") || "[]");
    existing.unshift(caseData);
    sessionStorage.setItem("medikiosk_cases", JSON.stringify(existing));
    sessionStorage.setItem("medikiosk_last_case", JSON.stringify(caseData));

    navigate("/done");
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("sum_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("sum_eyebrow")}</p>
          <h1 style={styles.title}>{tr("sum_title")}</h1>
          <p style={styles.desc}>
            {tr("sum_desc_prefix")} {patient.name || "patient"}{tr("sum_desc_suffix")}
          </p>

          {redFlags.length > 0 && (
            <div style={styles.redBox}>
              <div style={styles.redTitle}>{tr("sum_red_title")}</div>
              {redFlags.map((r) => (
                <div key={r}>• {r}</div>
              ))}
            </div>
          )}

          <div style={styles.section}>
            <Row label={tr("sum_cc")} value={complaint} />
            <Row label={tr("sum_dur")} value={duration} />
            <Row label={tr("sum_sev")} value={severity !== "—" ? `${severity}/10` : "—"} />
            <Row label={tr("sum_pmh")} value={past} />
            <Row label={tr("sum_alg")} value={allergies} />
            <Row
              label={tr("sum_doc")}
              value={
                ocr
                  ? ocr.entities.map((e) => `${e.label} ${e.value}`).join(" · ")
                  : tr("sum_no_doc")
              }
            />
          </div>

          <div style={styles.notice}>{tr("sum_notice")}</div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/documents")}
            >
              {tr("back")}
            </button>

            <button type="button" style={styles.continueBtn} onClick={finish}>
              {tr("sum_submit")}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={styles.row}>
      <span style={styles.rowLabel}>{label}</span>
      <span style={styles.rowValue}>{value}</span>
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
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: "0 0 20px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  redBox: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    borderRadius: "12px",
    padding: "12px 14px",
    marginBottom: "16px",
    fontWeight: 600,
    fontSize: "0.92rem",
  },
  redTitle: {
    fontWeight: 800,
    marginBottom: "6px",
  },
  section: {
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "8px 16px",
    marginBottom: "16px",
    background: "#f8fafc",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "12px 0",
    borderBottom: "1px solid #eef2f7",
  },
  rowLabel: {
    color: "#64748b",
    fontWeight: 650,
    fontSize: "0.92rem",
  },
  rowValue: {
    color: "#0f172a",
    fontWeight: 750,
    fontSize: "0.92rem",
    textAlign: "right",
    maxWidth: "60%",
  },
  notice: {
    marginBottom: "22px",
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

export default Summary;