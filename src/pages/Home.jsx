import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

export default function Home() {
  const ctx = useContext(AppContext);

  const { totalStudents = 0, totalCourses = 0, totalEnrollments = 0 } = ctx?.kpis || {};

  return (
    <div className="panel">
      <div className="panelHeader">
        <div className="panelTitle">Dashboard</div>
        <div className="muted">Local data is stored in localStorage</div>
      </div>

      <section className="kpis">
        <div className="kpi">
          <div className="kpiValue">{totalStudents}</div>
          <div className="kpiLabel">Students</div>
        </div>
        <div className="kpi">
          <div className="kpiValue">{totalCourses}</div>
          <div className="kpiLabel">Courses</div>
        </div>
        <div className="kpi">
          <div className="kpiValue">{totalEnrollments}</div>
          <div className="kpiLabel">Enrollments</div>
        </div>
      </section>

      <hr />

      <div className="grid2">
        <div className="notice">
          <div className="noticeStrong">Manage Students</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Add, view, delete students. Search is available in the Students page.
          </div>
          <div style={{ marginTop: 12 }}>
            <Link className="btn btnPrimary" to="/students">
              Go to Students
            </Link>
          </div>
        </div>

        <div className="notice">
          <div className="noticeStrong">Manage Courses & Enrollments</div>
          <div className="muted" style={{ marginTop: 6 }}>
            Add courses, enroll students, prevent duplicate enrollments, and remove enrollments.
          </div>
          <div className="btnRow" style={{ marginTop: 12 }}>
            <Link className="btn btnPrimary" to="/courses">
              Courses
            </Link>
            <Link className="btn" to="/enroll">
              Enroll
            </Link>
            <Link className="btn" to="/enrollments">
              Enrollments
            </Link>
          </div>
        </div>
      </div>

      <div className="footerHint">
        Try adding data, then refresh the browser — it should persist via localStorage.
      </div>
    </div>
  );
}
