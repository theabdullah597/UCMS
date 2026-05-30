import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";

export default function Enroll() {
  const ctx = useContext(AppContext);
  const { students = [], courses = [], enrollStudent } = ctx || {};

  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const studentOptions = useMemo(
    () => students.slice().sort((a, b) => a.name.localeCompare(b.name)),
    [students],
  );
  const courseOptions = useMemo(
    () => courses.slice().sort((a, b) => a.title.localeCompare(b.title)),
    [courses],
  );

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!studentId) {
      setError("Please select a student.");
      return;
    }
    if (!courseId) {
      setError("Please select a course.");
      return;
    }

    const res = enrollStudent?.({ studentId, courseId });
    if (!res?.ok) {
      setError(res?.error || "Failed to enroll.");
      return;
    }

    setSuccess("Enrollment created successfully.");
    setStudentId("");
    setCourseId("");
  }

  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <div className="panelTitle">Enroll Student</div>
          <div className="muted">
            Enroll a student into a course (no duplicate enrollments).
          </div>
        </div>
      </div>

      <form className="formGrid" onSubmit={onSubmit}>
        <div>
          <label className="label">Student</label>
          <select
            className="select"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option value="">Select student...</option>
            {studentOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} {s.email ? `(${s.email})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Course</label>
          <select
            className="select"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
          >
            <option value="">Select course...</option>
            {courseOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} {c.code ? `(${c.code})` : ""}
              </option>
            ))}
          </select>
        </div>

        {error ? (
          <div className="notice" role="alert">
            <div className="noticeStrong">Error</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {error}
            </div>
          </div>
        ) : null}

        {success ? (
          <div className="notice">
            <div className="noticeStrong">Success</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {success}
            </div>
          </div>
        ) : null}

        <div className="btnRow">
          <button className="btn btnPrimary" type="submit">
            Enroll
          </button>
        </div>

        {!students.length || !courses.length ? (
          <div className="footerHint">
            {students.length ? null : "Add at least one student. "}
            {courses.length ? null : "Add at least one course. "}
          </div>
        ) : null}
      </form>
    </div>
  );
}
