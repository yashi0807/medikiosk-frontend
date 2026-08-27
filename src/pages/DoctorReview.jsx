import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

function DoctorReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lang = getLang();
  const tr = (key) => t(lang, key);

  const initial = useMemo(() => {
    const saved = JSON.parse(sessionStorage.getItem("medikiosk_cases") || "[]");
    const all = [...saved, ...DEMO_CASES];
    return all.find((c) => c.id === id) || all[0];
  }, [id]);

  const [note, setNote] = useState("");
  const [editing, setEditing] = useState(false);
  const [confirmed, setConfirmed] = useState(initial?.status === "confirmed");
  const [summary, setSummary] = useState({
    chief: initial?.answers?.chief_complaint || "",
    duration: initial?.answers?.duration || "",
    severity: initial?.answers?.severity || "",
    past: initial?.answers?.past_history || "",
    allergies: initial?.answers?.allergies || "",
    labs: initial?.ocr
      ? initial.ocr.entities.map((e) => `${e.label} ${e.value}`).join(" · ")
      : tr("sum_no_doc"),
    hpi: `${initial?.name || "Patient"}, ${initial?.age || "—"}Y ${
      initial?.gender || ""
    }, presents with ${initial?.answers?.chief_complaint || "complaint"} for ${
      initial?.answers?.duration || "unknown duration"
    }. Severity ${initial?.answers?.severity || "—"}/10.`,
  });

  useEffect(() => {
    if (!initial) navigate("/doctor");
  }, [initial, navigate]);

  if (!initial) return null;

  const update = (key, value) => {
    setSummary((s) => ({ ...s, [key]: value }));
  };

  const confirm = () => {
    const saved = JSON.parse(sessionStorage.getItem("medikiosk_cases") || "[]");
    const updated = saved.map((c) =>
      c.id === initial.id
        ? { ...c, status: "confirmed", doctorNote: note, summary }
        : c
    );

    if (!saved.find((c) => c.id === initial.id)) {
      updated.unshift({
        ...initial,
        status: "confirmed",
        doctorNote: note,
        summary,
      });
    }

    sessionStorage.setItem("medikiosk_cases", JSON.stringify(updated));
    setConfirmed(true);
    setEditing(false);
  };

  return (
    <div style={styles.page}>
      <header style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          MediKiosk
        </div>
        <div style={styles.step}>{tr("review_step")}</div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <div style={styles.headerRow}>
            <div>
              <h1 style={styles.title}>{initial.name}</h1>
              <p style={styles.meta}>
                {initial.id} · {initial.age}Y · {initial.gender} · {initial.phone}
              </p>
            </div>
            {(initial.redFlags || []).length > 0 && (
              <div style={styles.redBox}>
                <strong>🚩 {tr("sum_red_title")}</strong>
                {initial.redFlags.map((r) => (
                  <div key={r}>• {r}</div>
                ))}
              </div>
            )}
          </div>

          <div style={styles.toolbar}>
            <span style={styles.eyebrow}>{tr("ai_summary_editable")}</span>
            {!confirmed && (
              <button
                type="button"
                style={styles.editBtn}
                onClick={() => setEditing((v) => !v)}
              >
                {editing ? tr("preview") : tr("edit")}
              </button>
            )}
          </div>

          <Field
            label={tr("sum_cc")}
            value={summary.chief}
            editing={editing}
            onChange={(v) => update("chief", v)}
          />
          <Field
            label="HPI"
            value={summary.hpi}
            editing={editing}
            multiline
            onChange={(v) => update("hpi", v)}
          />
          <Field
            label={tr("sum_dur")}
            value={summary.duration}
            editing={editing}
            onChange={(v) => update("duration", v)}
          />
          <Field
            label={tr("sum_sev")}
            value={summary.severity}
            editing={editing}
            onChange={(v) => update("severity", v)}
          />
          <Field
            label={tr("sum_pmh")}
            value={summary.past}
            editing={editing}
            onChange={(v) => update("past", v)}
          />
          <Field
            label={tr("sum_alg")}
            value={summary.allergies}
            editing={editing}
            onChange={(v) => update("allergies", v)}
          />
          <Field
            label={tr("sum_doc")}
            value={summary.labs}
            editing={editing}
            multiline
            onChange={(v) => update("labs", v)}
          />

          <label style={styles.label}>
            {tr("doctor_note")}
            <textarea
              style={styles.textarea}
              rows={3}
              disabled={confirmed}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={tr("doc_note_ph")}
            />
          </label>

          <div style={styles.notice}>{tr("sum_notice")}</div>

          {confirmed ? (
            <div style={styles.successBox}>
              <h3 style={{ margin: "0 0 8px", color: "#047857" }}>
                {tr("verified_title")}
              </h3>
              <p style={{ margin: "0 0 14px", color: "#334155" }}>
                {tr("verified_desc")}
              </p>
              <button
                type="button"
                style={styles.primaryBtn}
                onClick={() => navigate("/doctor")}
              >
                {tr("back_queue")}
              </button>
            </div>
          ) : (
            <div style={styles.actions}>
              <button
                type="button"
                style={styles.backBtn}
                onClick={() => navigate("/doctor")}
              >
                {tr("back_queue")}
              </button>
              <button
                type="button"
                style={styles.rejectBtn}
                onClick={() => {
                  alert("AI draft rejected.");
                  navigate("/doctor");
                }}
              >
                {tr("reject_draft")}
              </button>
              <button type="button" style={styles.primaryBtn} onClick={confirm}>
                {tr("confirm_save")}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Field({ label, value, editing, onChange, multiline }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <div style={styles.fieldLabel}>{label}</div>
      {editing ? (
        multiline ? (
          <textarea
            style={styles.textarea}
            rows={3}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <input
            style={styles.input}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )
      ) : (
        <div style={styles.fieldValue}>{value || "—"}</div>
      )}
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
    maxWidth: "760px",
    margin: "0 auto",
    padding: "32px 20px 60px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "32px",
    border: "1px solid #e8eef7",
    boxShadow: "0 10px 40px rgba(15, 23, 42, 0.06)",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "18px",
  },
  title: {
    margin: "0 0 4px",
    fontSize: "1.7rem",
    fontWeight: 800,
    color: "#0f172a",
  },
  meta: {
    margin: 0,
    color: "#64748b",
    fontWeight: 600,
  },
  redBox: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    borderRadius: "12px",
    padding: "10px 12px",
    fontSize: "0.85rem",
    fontWeight: 600,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  eyebrow: {
    fontSize: "0.78rem",
    fontWeight: 800,
    letterSpacing: "0.06em",
    color: "#2563eb",
  },
  editBtn: {
    border: "1.5px solid #cbd5e1",
    background: "#fff",
    borderRadius: "8px",
    padding: "8px 12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  fieldLabel: {
    fontSize: "0.75rem",
    fontWeight: 800,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: "4px",
  },
  fieldValue: {
    fontSize: "0.98rem",
    color: "#0f172a",
    fontWeight: 600,
    lineHeight: 1.45,
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontWeight: 700,
    color: "#334155",
    fontSize: "0.9rem",
    marginTop: "8px",
  },
  input: {
    width: "100%",
    border: "1.5px solid #cbd5e1",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "1rem",
    fontFamily: "inherit",
  },
  textarea: {
    width: "100%",
    border: "1.5px solid #cbd5e1",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "1rem",
    fontFamily: "inherit",
    resize: "vertical",
  },
  notice: {
    margin: "16px 0",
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
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "flex-end",
  },
  backBtn: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    background: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  rejectBtn: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    background: "#dc2626",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  primaryBtn: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#059669",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },
  successBox: {
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
    borderRadius: "14px",
    padding: "16px",
  },
};

export default DoctorReview;