import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";
import StudentCard from "../components/StudentCard.jsx";

export default function Students() {
  const ctx = useContext(AppContext);
  const { students = [], addStudent, deleteStudent } = ctx || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => {
      const n = String(s.name ?? "").toLowerCase();
      const e = String(s.email ?? "").toLowerCase();
      return n.includes(q) || e.includes(q) || String(s.id).includes(q);
    });
  }, [query, students]);

  function onSubmit(e) {
    e.preventDefault();
    setError("");

    const res = addStudent?.({ name, email });
    if (!res?.ok) {
      setError(res?.error || "Failed to add student.");
      return;
    }
    setName("");
    setEmail("");
  }

  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <div className="panelTitle">Students</div>
          <div className="muted">Add, view, delete students + search.</div>
        </div>
      </div>

      <form className="formGrid" onSubmit={onSubmit}>
        <div>
          <label className="label">Student Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Alice Johnson"
          />
        </div>

        <div>
          <label className="label">Email (optional)</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g., alice@uni.edu"
          />
        </div>

        {error ? (
          <div className="notice" role="alert">
            <div className="noticeStrong">Error</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {error}
            </div>
          </div>
        ) : null}

        <div className="btnRow">
          <button className="btn btnPrimary" type="submit">
            Add Student
          </button>
        </div>
      </form>

      <hr />

      <div className="panelHeader" style={{ marginBottom: 10 }}>
        <div className="panelTitle">Search</div>
      </div>

      <input
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, email, or id..."
      />

      <div className="footerHint" style={{ marginTop: 10 }}>
        Showing <b>{filtered.length}</b> of <b>{students.length}</b>
      </div>

      <div style={{ height: 14 }} />

      {filtered.length ? (
        <div className="cardGrid">
          {filtered.map((s) => (
            <StudentCard key={s.id} student={s} onDelete={deleteStudent} />
          ))}
        </div>
      ) : (
        <div className="notice">
          <div className="noticeStrong">No students found.</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Add a student or adjust the search.
          </div>
        </div>
      )}
    </div>
  );
}
