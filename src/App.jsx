import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Students from "./pages/Students.jsx";
import Courses from "./pages/Courses.jsx";
import Enroll from "./pages/Enroll.jsx";
import Enrollments from "./pages/Enrollments.jsx";
import StudentDetail from "./pages/StudentDetail.jsx";

export default function App() {
  return (
    <div className="appShell">
      <Navbar />

      <main className="appMain">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/student/:id" element={<StudentDetail />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
