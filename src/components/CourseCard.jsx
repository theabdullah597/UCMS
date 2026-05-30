import React from "react";

export default function CourseCard({ course, onDelete }) {
  return (
    <div className="card">
      <div className="row">
        <div className="cardTitle">{course.title}</div>
        <span className="badge">{course.code ? course.code : "—"}</span>
      </div>

      <div className="cardMeta">
        Course ID: <b>{course.id}</b>
      </div>

      <div className="btnRow">
        {/* No separate course detail page required by assignment */}
        <button
          className="btn btnDanger"
          type="button"
          onClick={() => onDelete?.(course.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
