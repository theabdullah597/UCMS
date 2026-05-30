import React from "react";

function Badge({ variant, children }) {
  return (
    <span
      className={`badge ${variant === "success" ? "badgeSuccess" : variant === "danger" ? "badgeDanger" : ""}`}
    >
      {children}
    </span>
  );
}

export default function EnrollmentTable({
  enrollments,
  studentsById,
  coursesById,
  onRemove,
}) {
  if (!enrollments?.length) {
    return (
      <div className="notice">
        <span className="noticeStrong">No enrollments yet.</span> Enroll
        students to see data here.
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panelHeader">
        <div className="panelTitle">All Enrollments</div>
        <Badge variant="success">{enrollments.length} total</Badge>
      </div>

      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Enrolled At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e) => {
              const student = studentsById?.get?.(e.studentId);
              const course = coursesById?.get?.(e.courseId);

              return (
                <tr key={e.id}>
                  <td>{student ? student.name : `Student #${e.studentId}`}</td>
                  <td>{course ? course.title : `Course #${e.courseId}`}</td>
                  <td>
                    {e.enrolledAt
                      ? new Date(e.enrolledAt).toLocaleString()
                      : "—"}
                  </td>
                  <td>
                    <button
                      className="btn btnDanger"
                      type="button"
                      onClick={() => onRemove?.(e.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="footerHint">
        Tip: Removing an enrollment updates localStorage immediately.
      </div>
    </div>
  );
}
