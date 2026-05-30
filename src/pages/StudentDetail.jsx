import React, { useContext, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";

export default function StudentDetail() {
  const { id } = useParams();
  const ctx = useContext(AppContext);

  const { students = [], courses = [], enrollments = [] } = ctx || {};

  const student = students.find((s) => String(s.id) === String(id));
  const coursesById = useMemo(() => {
    const map = new Map();
    courses.forEach((c) => map.set(c.id, c));
    return map;
  }, [courses]);

  const studentEnrollments = useMemo(() => {
    return enrollments.filter((e) => String(e.studentId) === String(id));
  }, [enrollments, id]);

  if (!student) {
    return (
      <div className="panel">
        <div className="panelHeader">
          <div className="panelTitle">Student Not Found</div>
        </div>
        <div className="notice">
          <div className="noticeStrong">No student exists with ID: {id}</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Return to Students page to select another student.
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <Link className="btn btnPrimary" to="/students">
            Back to Students
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panelHeader">
        <div>
          <div className="panelTitle">Student Details</div>
          <div className="muted" style={{ marginTop: 6 }}>
            ID: <b>{student.id}</b>
          </div>
        </div>

        <div>
          <Link className="btn" to="/students">
            Back
          </Link>
        </div>
      </div>

      <div className="grid2">
        <div className="notice">
          <div className="noticeStrong">{student.name}</div>
          <div className="muted" style={{ marginTop: 6 }}>
            {student.email ? `Email: ${student.email}` : "No email provided"}
          </div>
        </div>

        <div className="notice">
          <div className="noticeStrong">{studentEnrollments.length}</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Courses enrolled
          </div>
        </div>
      </div>

      <hr />

      <div className="panelHeader" style={{ marginBottom: 10 }}>
        <div className="panelTitle">Enrolled Courses</div>
      </div>

      {studentEnrollments.length ? (
        <div className="cardGrid">
          {studentEnrollments.map((e) => {
            const course = coursesById.get(e.courseId);
            return (
              <div className="card" key={e.id}>
                <div className="row">
                  <div className="cardTitle">
                    {course?.title ?? `Course #${e.courseId}`}
                  </div>
                  <span className="badge">{course?.code ?? "—"}</span>
                </div>

                <div className="cardMeta">
                  Enrolled At:{" "}
                  <b>
                    {e.enrolledAt
                      ? new Date(e.enrolledAt).toLocaleString()
                      : "—"}
                  </b>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="notice">
          <div className="noticeStrong">No enrollments yet.</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Enroll this student in a course from the Enroll page.
          </div>
          <div style={{ marginTop: 14 }}>
            <Link className="btn btnPrimary" to="/enroll">
              Enroll now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
