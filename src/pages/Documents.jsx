import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { t, getLang } from "../translations";

const DEMO_RESULT = {
  type: "Lab Report",
  date: "2024-01-05",
  entities: [
    { label: "HbA1c", value: "8.2%", status: "high" },
    { label: "Fasting Glucose", value: "142 mg/dL", status: "high" },
    { label: "Hemoglobin", value: "13.1 g/dL", status: "normal" },
    { label: "BP (note)", value: "148/92", status: "high" },
  ],
};

function Documents() {
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const [fileName, setFileName] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setResult(null);
  };

  const runFakeOcr = () => {
    setScanning(true);
    setTimeout(() => {
      setResult(DEMO_RESULT);
      sessionStorage.setItem("medikiosk_ocr", JSON.stringify(DEMO_RESULT));
      setScanning(false);
    }, 1500);
  };

  const goNext = () => {
    if (result) {
      sessionStorage.setItem("medikiosk_ocr", JSON.stringify(result));
    }
    navigate("/summary");
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("doc_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>{tr("doc_eyebrow")}</p>
          <h1 style={styles.title}>{tr("doc_title")}</h1>
          <p style={styles.desc}>{tr("doc_desc")}</p>

          <label style={styles.dropzone}>
            <input
              type="file"
              accept="image/*,.pdf"
              hidden
              onChange={onFileChange}
            />
            <div style={{ fontSize: "2rem" }}>📄</div>
            <div style={styles.dropTitle}>{tr("doc_tap_upload")}</div>
            <div style={styles.dropSub}>{tr("doc_types")}</div>
          </label>

          {fileName && (
            <div style={styles.fileBox}>
              <div style={styles.fileName}>📎 {fileName}</div>
              <button
                type="button"
                style={styles.scanBtn}
                onClick={runFakeOcr}
                disabled={scanning}
              >
                {scanning ? tr("doc_extracting") : tr("doc_run_ocr")}
              </button>
            </div>
          )}

          {result && (
            <div style={styles.resultBox}>
              <h3 style={styles.resultTitle}>
                Extracted · {result.type} · {result.date}
              </h3>
              <div style={styles.entityGrid}>
                {result.entities.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      ...styles.entity,
                      ...(item.status === "high" ? styles.entityHigh : {}),
                    }}
                  >
                    <div style={styles.entityLabel}>{item.label}</div>
                    <div style={styles.entityValue}>{item.value}</div>
                    {item.status === "high" && (
                      <div style={styles.badge}>M8 · Abnormal</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={styles.notice}>{tr("doc_notice")}</div>

          <div style={styles.actions}>
            <button
              type="button"
              style={styles.backBtn}
              onClick={() => navigate("/history")}
            >
              {tr("back")}
            </button>

            <button type="button" style={styles.continueBtn} onClick={goNext}>
              {result ? tr("doc_gen_summary") : tr("doc_skip")}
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
    fontSize: "1.8rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  desc: {
    margin: "0 0 22px",
    fontSize: "1.05rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  dropzone: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "36px 16px",
    borderRadius: "16px",
    border: "2px dashed #2563eb",
    background: "#eff6ff",
    cursor: "pointer",
    marginBottom: "16px",
  },
  dropTitle: {
    fontWeight: 800,
    color: "#0f172a",
    fontSize: "1.1rem",
  },
  dropSub: {
    fontSize: "0.9rem",
    color: "#64748b",
    fontWeight: 600,
  },
  fileBox: {
    marginBottom: "16px",
  },
  fileName: {
    fontWeight: 700,
    color: "#334155",
    marginBottom: "10px",
  },
  scanBtn: {
    width: "100%",
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
  },
  resultBox: {
    marginBottom: "16px",
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    background: "#f8fafc",
  },
  resultTitle: {
    margin: "0 0 12px",
    color: "#0f172a",
    fontSize: "1.05rem",
  },
  entityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
    gap: "10px",
  },
  entity: {
    padding: "12px",
    borderRadius: "12px",
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
  },
  entityHigh: {
    background: "#fffbeb",
    border: "1px solid #fcd34d",
  },
  entityLabel: {
    fontSize: "0.8rem",
    fontWeight: 700,
    color: "#64748b",
    marginBottom: "4px",
  },
  entityValue: {
    fontSize: "1.1rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  badge: {
    marginTop: "6px",
    fontSize: "0.75rem",
    fontWeight: 800,
    color: "#b45309",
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

export default Documents;