import React, { createContext, useEffect, useMemo, useState } from "react";

export const AppContext = createContext(null);

const LS_KEYS = {
  students: "ucms_students_v1",
  courses: "ucms_courses_v1",
  enrollments: "ucms_enrollments_v1",
};

function safeParse(json, fallback) {
  try {
    if (!json) return fallback;
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

function nextId(arr) {
  // Simple stable id generation
  const max = arr.reduce(
    (m, x) => (typeof x?.id === "number" ? Math.max(m, x.id) : m),
    0,
  );
  return max + 1;
}

export function AppProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const loadedStudents = safeParse(
      localStorage.getItem(LS_KEYS.students),
      [],
    );
    const loadedCourses = safeParse(localStorage.getItem(LS_KEYS.courses), []);
    const loadedEnrollments = safeParse(
      localStorage.getItem(LS_KEYS.enrollments),
      [],
    );

    setStudents(Array.isArray(loadedStudents) ? loadedStudents : []);
    setCourses(Array.isArray(loadedCourses) ? loadedCourses : []);
    setEnrollments(Array.isArray(loadedEnrollments) ? loadedEnrollments : []);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(LS_KEYS.students, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.courses, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.enrollments, JSON.stringify(enrollments));
  }, [enrollments]);

  const studentById = useMemo(() => {
    const map = new Map();
    students.forEach((s) => map.set(s.id, s));
    return map;
  }, [students]);

  const courseById = useMemo(() => {
    const map = new Map();
    courses.forEach((c) => map.set(c.id, c));
    return map;
  }, [courses]);

  function addStudent({ name, email }) {
    const trimmedName = String(name ?? "").trim();
    const trimmedEmail = String(email ?? "").trim();

    if (!trimmedName) return { ok: false, error: "Student name is required." };
    const newStudent = {
      id: nextId(students),
      name: trimmedName,
      email: trimmedEmail,
    };

    setStudents((prev) => [...prev, newStudent]);
    return { ok: true, student: newStudent };
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => String(s.id) !== String(id)));
    // Remove enrollments that reference this student
    setEnrollments((prev) =>
      prev.filter((e) => String(e.studentId) !== String(id)),
    );
  }

  function addCourse({ title, code }) {
    const trimmedTitle = String(title ?? "").trim();
    const trimmedCode = String(code ?? "").trim();

    if (!trimmedTitle) return { ok: false, error: "Course title is required." };
    const newCourse = {
      id: nextId(courses),
      title: trimmedTitle,
      code: trimmedCode,
    };

    setCourses((prev) => [...prev, newCourse]);
    return { ok: true, course: newCourse };
  }

  function deleteCourse(id) {
    setCourses((prev) => prev.filter((c) => String(c.id) !== String(id)));
    // Remove enrollments that reference this course
    setEnrollments((prev) =>
      prev.filter((e) => String(e.courseId) !== String(id)),
    );
  }

  function canEnroll(studentId, courseId) {
    const sid = String(studentId);
    const cid = String(courseId);
    return !enrollments.some(
      (e) => String(e.studentId) === sid && String(e.courseId) === cid,
    );
  }

  function enrollStudent({ studentId, courseId }) {
    const sid = String(studentId);
    const cid = String(courseId);

    if (
      !studentById.get(Number(sid)) &&
      !students.some((s) => String(s.id) === sid)
    ) {
      return { ok: false, error: "Selected student does not exist." };
    }
    if (
      !courseById.get(Number(cid)) &&
      !courses.some((c) => String(c.id) === cid)
    ) {
      return { ok: false, error: "Selected course does not exist." };
    }
    if (!canEnroll(sid, cid)) {
      return { ok: false, error: "Duplicate enrollment is not allowed." };
    }

    const newEnrollment = {
      id:
        enrollments.reduce(
          (m, x) => Math.max(m, typeof x?.id === "number" ? x.id : 0),
          0,
        ) + 1,
      studentId: Number(sid),
      courseId: Number(cid),
      enrolledAt: new Date().toISOString(),
    };

    setEnrollments((prev) => [...prev, newEnrollment]);
    return { ok: true, enrollment: newEnrollment };
  }

  function removeEnrollment(enrollmentId) {
    setEnrollments((prev) =>
      prev.filter((e) => String(e.id) !== String(enrollmentId)),
    );
  }

  function clearAll() {
    setStudents([]);
    setCourses([]);
    setEnrollments([]);
    localStorage.removeItem(LS_KEYS.students);
    localStorage.removeItem(LS_KEYS.courses);
    localStorage.removeItem(LS_KEYS.enrollments);
  }

  const kpis = useMemo(() => {
    const totalStudents = students.length;
    const totalCourses = courses.length;
    const totalEnrollments = enrollments.length;
    return { totalStudents, totalCourses, totalEnrollments };
  }, [students.length, courses.length, enrollments.length]);

  const value = {
    students,
    courses,
    enrollments,
    kpis,

    addStudent,
    deleteStudent,

    addCourse,
    deleteCourse,

    enrollStudent,
    removeEnrollment,

    clearAll,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
