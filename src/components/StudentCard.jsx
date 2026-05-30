import React from "react";
import { Link } from "react-router-dom";

export default function StudentCard({ student, onDelete }) {
  return (
    <div className="card">
      <div className="row">
        <div className="cardTitle">{student.name}</div>
        <span className="badge">
          {student.email ? student.email : "No email"}
        </span>
      </div>

      <div className="cardMeta">
        Student ID: <b>{student.id}</b>
      </div>

      <div className="btnRow">
        <Link className="btn btnPrimary" to={`/student/${student.id}`}>
          View Details
        </Link>
        <button
          className="btn btnDanger"
          type="button"
          onClick={() => onDelete?.(student.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
