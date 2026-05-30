import React, { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import EnrollmentTable from "../components/EnrollmentTable.jsx";

export default function Enrollments() {
  const ctx = useContext(AppContext);
  const {
    enrollments = [],
    students = [],
    courses = [],
    removeEnrollment,
  } = ctx || {};

  const studentsById = new Map((students || []).map((s) => [Number(s.id), s]));
  const coursesById = new Map((courses || []).map((c) => [Number(c.id), c]));

  return (
    <div>
      <EnrollmentTable
        enrollments={enrollments}
        studentsById={studentsById}
        coursesById={coursesById}
        onRemove={removeEnrollment}
      />
    </div>
  );
}
